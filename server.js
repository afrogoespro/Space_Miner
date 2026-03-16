const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const HOST = "0.0.0.0";
const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const ROOM_PLAYER_TIMEOUT_MS = 20000;
const ROOM_IDLE_TIMEOUT_MS = 30 * 60 * 1000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".txt": "text/plain; charset=utf-8"
};

const rooms = new Map();

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

function sendText(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(payload);
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Payload too large"));
        request.destroy();
      }
    });
    request.on("end", () => {
      if (!body) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch (_error) {
        reject(new Error("Invalid JSON body"));
      }
    });
    request.on("error", reject);
  });
}

function createRoomId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let roomId = "";
  do {
    roomId = Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
  } while (rooms.has(roomId));
  return roomId;
}

function createSeed() {
  return `sector-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function pruneRooms() {
  const now = Date.now();
  for (const [roomId, room] of rooms.entries()) {
    for (const [playerId, player] of room.players.entries()) {
      if (now - player.updatedAt > ROOM_PLAYER_TIMEOUT_MS) {
        room.players.delete(playerId);
      }
    }

    if (room.players.size === 0 && now - room.updatedAt > ROOM_IDLE_TIMEOUT_MS) {
      rooms.delete(roomId);
    }
  }
}

function getRoom(roomId) {
  pruneRooms();
  return rooms.get(roomId);
}

function serializeRoom(room) {
  return {
    roomId: room.id,
    seed: room.seed,
    players: Array.from(room.players.values()).map((player) => player.snapshot),
    nodes: room.nodes
  };
}

function joinRoom(room, playerId, name) {
  const now = Date.now();
  const player = room.players.get(playerId) || {
    id: playerId,
    updatedAt: now,
    snapshot: {
      id: playerId,
      name,
      shipType: "unassigned",
      x: 0,
      y: 0,
      angle: 0,
      vx: 0,
      vy: 0,
      dockedStationId: "prospect",
      hull: 100,
      maxHull: 100,
      cargoUsed: 0,
      cargoCapacity: 0,
      miningActive: false,
      updatedAt: now
    }
  };

  player.snapshot.name = name;
  player.updatedAt = now;
  player.snapshot.updatedAt = now;
  room.players.set(playerId, player);
  room.updatedAt = now;
}

function applyRoomNodeUpdates(room, nodeUpdates) {
  if (!nodeUpdates || typeof nodeUpdates !== "object") {
    return;
  }

  for (const [nodeId, patch] of Object.entries(nodeUpdates)) {
    if (!patch || typeof patch.quantity !== "number") {
      continue;
    }
    room.nodes[nodeId] = { quantity: Math.max(0, Math.floor(patch.quantity)) };
  }
}

function serveStatic(requestPath, response) {
  const resolvedPath = path.normalize(requestPath === "/" ? "/index.html" : requestPath);
  const safePath = path.join(ROOT, resolvedPath);
  if (!safePath.startsWith(ROOT)) {
    sendText(response, 403, "Forbidden");
    return;
  }

  fs.readFile(safePath, (error, content) => {
    if (error) {
      sendText(response, 404, "Not found");
      return;
    }

    const extension = path.extname(safePath).toLowerCase();
    response.writeHead(200, {
      "Content-Type": MIME_TYPES[extension] || "application/octet-stream",
      "Cache-Control": extension === ".html" ? "no-store" : "public, max-age=3600"
    });
    response.end(content);
  });
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  pruneRooms();

  if (url.pathname === "/api/health" && request.method === "GET") {
    sendJson(response, 200, { ok: true, rooms: rooms.size });
    return;
  }

  if (url.pathname === "/api/rooms" && request.method === "POST") {
    try {
      const body = await readBody(request);
      const roomId = createRoomId();
      const room = {
        id: roomId,
        seed: createSeed(),
        players: new Map(),
        nodes: {},
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      rooms.set(roomId, room);
      joinRoom(room, body.playerId || `pilot-${Date.now()}`, (body.name || "Pilot").slice(0, 18));
      sendJson(response, 200, serializeRoom(room));
    } catch (error) {
      sendText(response, 400, error.message);
    }
    return;
  }

  const roomMatch = url.pathname.match(/^\/api\/rooms\/([A-Z0-9]+)\/(join|sync|leave)$/);
  if (roomMatch) {
    const roomId = roomMatch[1];
    const action = roomMatch[2];
    const room = getRoom(roomId);

    if (!room) {
      sendText(response, 404, "Room not found");
      return;
    }

    try {
      const body = await readBody(request);
      if (action === "join") {
        joinRoom(room, body.playerId || `pilot-${Date.now()}`, (body.name || "Pilot").slice(0, 18));
        sendJson(response, 200, serializeRoom(room));
        return;
      }

      if (action === "sync") {
        const now = Date.now();
        const playerId = body.playerId;
        if (!playerId) {
          sendText(response, 400, "Missing playerId");
          return;
        }

        joinRoom(room, playerId, (body.name || "Pilot").slice(0, 18));
        const player = room.players.get(playerId);
        player.updatedAt = now;
        player.snapshot = {
          ...player.snapshot,
          ...(body.snapshot || {}),
          id: playerId,
          name: (body.name || player.snapshot.name || "Pilot").slice(0, 18),
          updatedAt: now
        };
        applyRoomNodeUpdates(room, body.nodes);
        room.updatedAt = now;
        sendJson(response, 200, serializeRoom(room));
        return;
      }

      if (action === "leave") {
        room.players.delete(body.playerId);
        room.updatedAt = Date.now();
        sendJson(response, 200, { ok: true });
        return;
      }
    } catch (error) {
      sendText(response, 400, error.message);
      return;
    }
  }

  serveStatic(url.pathname, response);
});

server.listen(PORT, HOST, () => {
  console.log(`Starfreight v1.48 local server running at http://localhost:${PORT}`);
});
