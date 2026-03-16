const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ui = {
  creditsValue: document.getElementById("creditsValue"),
  fuelValue: document.getElementById("fuelValue"),
  cargoValue: document.getElementById("cargoValue"),
  flightModeValue: document.getElementById("flightModeValue"),
  sectorValue: document.getElementById("sectorValue"),
  nearestStationValue: document.getElementById("nearestStationValue"),
  velocityValue: document.getElementById("velocityValue"),
  throttleValue: document.getElementById("throttleValue"),
  throttleFill: document.getElementById("throttleFill"),
  throttleHudValue: document.getElementById("throttleHudValue"),
  scannerValue: document.getElementById("scannerValue"),
  zoomValue: document.getElementById("zoomValue"),
  miningValue: document.getElementById("miningValue"),
  orbitValue: document.getElementById("orbitValue"),
  currentStationValue: document.getElementById("currentStationValue"),
  terminalTitle: document.getElementById("terminalTitle"),
  terminalCreditsValue: document.getElementById("terminalCreditsValue"),
  hullFill: document.getElementById("hullFill"),
  hullValue: document.getElementById("hullValue"),
  dockHintValue: document.getElementById("dockHintValue"),
  terminalToggleButton: document.getElementById("terminalToggleButton"),
  terminalCloseButton: document.getElementById("terminalCloseButton"),
  resourceHintValue: document.getElementById("resourceHintValue"),
  hudMiningRangeValue: document.getElementById("hudMiningRangeValue"),
  hudMiningYieldValue: document.getElementById("hudMiningYieldValue"),
  hudHoldValue: document.getElementById("hudHoldValue"),
  hudCargoManifestValue: document.getElementById("hudCargoManifestValue"),
  hudCreditsValue: document.getElementById("hudCreditsValue"),
  hudFuelTopValue: document.getElementById("hudFuelTopValue"),
  hudCargoTopValue: document.getElementById("hudCargoTopValue"),
  hudStatusValue: document.getElementById("hudStatusValue"),
  hudTradeRouteValue: document.getElementById("hudTradeRouteValue"),
  hudResourceValue: document.getElementById("hudResourceValue"),
  hudResourceDetailValue: document.getElementById("hudResourceDetailValue"),
  hudAutopilotValue: document.getElementById("hudAutopilotValue"),
  hudAutopilotDetailValue: document.getElementById("hudAutopilotDetailValue"),
  serviceHint: document.getElementById("serviceHint"),
  refineryTable: document.getElementById("refineryTable"),
  refineryHint: document.getElementById("refineryHint"),
  marketCreditsValue: document.getElementById("marketCreditsValue"),
  marketTable: document.getElementById("marketTable"),
  upgradeTable: document.getElementById("upgradeTable"),
  routeList: document.getElementById("routeList"),
  logList: document.getElementById("logList"),
  stationOverlay: document.getElementById("stationOverlay"),
  dockButton: document.getElementById("dockButton"),
  refuelButton: document.getElementById("refuelButton"),
  repairButton: document.getElementById("repairButton"),
  rescueButton: document.getElementById("rescueButton"),
  hireMinerButton: document.getElementById("hireMinerButton"),
  musicToggleButton: document.getElementById("musicToggleButton"),
  musicNextButton: document.getElementById("musicNextButton"),
  musicVolumeSlider: document.getElementById("musicVolumeSlider"),
  musicVolumeValue: document.getElementById("musicVolumeValue"),
  sfxVolumeSlider: document.getElementById("sfxVolumeSlider"),
  sfxVolumeValue: document.getElementById("sfxVolumeValue"),
  musicTitleValue: document.getElementById("musicTitleValue"),
  sellAllButton: document.getElementById("sellAllButton"),
  marketToggle: document.getElementById("marketToggle"),
  marketSection: document.getElementById("marketSection"),
  upgradeToggle: document.getElementById("upgradeToggle"),
  upgradeSection: document.getElementById("upgradeSection"),
  pdsMode1Button: document.getElementById("pdsMode1Button"),
  pdsMode2Button: document.getElementById("pdsMode2Button"),
  pdsMode3Button: document.getElementById("pdsMode3Button"),
  autopilotToggleButton: document.getElementById("autopilotToggleButton"),
  orbitButton: document.getElementById("orbitButton"),
  orbitHint: document.getElementById("orbitHint"),
  canvasFrame: document.querySelector(".canvas-frame"),
  resourceContextMenu: document.getElementById("resourceContextMenu"),
  resourceContextTitle: document.getElementById("resourceContextTitle"),
  resourceContextDetail: document.getElementById("resourceContextDetail"),
  resourceTravelButton: document.getElementById("resourceTravelButton"),
  resourceOrbitTightButton: document.getElementById("resourceOrbitTightButton"),
  resourceOrbitStandardButton: document.getElementById("resourceOrbitStandardButton"),
  resourceOrbitWideButton: document.getElementById("resourceOrbitWideButton"),
  resourceMineButton: document.getElementById("resourceMineButton"),
  tutorialToggle: document.getElementById("tutorialToggle"),
  tutorialBody: document.getElementById("tutorialBody"),
  tutorialHint: document.getElementById("tutorialHint"),
  contractorCountValue: document.getElementById("contractorCountValue"),
  contractorIncomeValue: document.getElementById("contractorIncomeValue"),
  contractorRosterLabel: document.getElementById("contractorRosterLabel"),
  contractorIncomeLabel: document.getElementById("contractorIncomeLabel"),
  contractorCopy: document.getElementById("contractorCopy"),
  contractorStatusValue: document.getElementById("contractorStatusValue"),
  fleetTierValue: document.getElementById("fleetTierValue"),
  contractorCapValue: document.getElementById("contractorCapValue"),
  hullLicenseValue: document.getElementById("hullLicenseValue"),
  nextUnlockValue: document.getElementById("nextUnlockValue"),
  multiplayerStatusValue: document.getElementById("multiplayerStatusValue"),
  multiplayerRoomValue: document.getElementById("multiplayerRoomValue"),
  wingmateCountValue: document.getElementById("wingmateCountValue"),
  coopBonusValue: document.getElementById("coopBonusValue"),
  multiplayerModeValue: document.getElementById("multiplayerModeValue"),
  multiplayerHint: document.getElementById("multiplayerHint"),
  playerNameInput: document.getElementById("playerNameInput"),
  roomIdInput: document.getElementById("roomIdInput"),
  createRoomButton: document.getElementById("createRoomButton"),
  joinRoomButton: document.getElementById("joinRoomButton"),
  leaveRoomButton: document.getElementById("leaveRoomButton"),
  shipSelectOverlay: document.getElementById("shipSelectOverlay"),
  combatShipButton: document.getElementById("combatShipButton"),
  haulerShipButton: document.getElementById("haulerShipButton"),
  miningShipButton: document.getElementById("miningShipButton"),
  explorerShipButton: document.getElementById("explorerShipButton")
};

const GOODS = {
  ore: { name: "Iron Ore", color: "#c89252", glow: "rgba(200, 146, 82, 0.45)", basePrice: 42 },
  refinedOre: { name: "Refined Steel", color: "#d7b388", glow: "rgba(215, 179, 136, 0.34)", basePrice: 116 },
  salvage: { name: "Titanium Salvage", color: "#7bd8ff", glow: "rgba(123, 216, 255, 0.42)", basePrice: 68 },
  data: { name: "Crystal Data Shards", color: "#b58cff", glow: "rgba(181, 140, 255, 0.45)", basePrice: 120 },
  fuelCells: { name: "Volatile Ice", color: "#83e6a3", glow: "rgba(131, 230, 163, 0.42)", basePrice: 54 },
  gold: { name: "Auric Gold Vein", color: "#ffd86b", glow: "rgba(255, 216, 107, 0.45)", basePrice: 182, requiredUpgrade: "oreFractureLaser" },
  refinedGold: { name: "Auric Ingot", color: "#ffe49a", glow: "rgba(255, 228, 154, 0.34)", basePrice: 418 },
  gas: { name: "Heliox Gas", color: "#78e2da", glow: "rgba(120, 226, 218, 0.42)", basePrice: 124, requiredUpgrade: "gasHarvester" },
  iridium: { name: "Iridium Lattice", color: "#ff93d1", glow: "rgba(255, 147, 209, 0.42)", basePrice: 214, requiredUpgrade: "deepCoreLance" },
  refinedIridium: { name: "Iridium Composite", color: "#ffc2e6", glow: "rgba(255, 194, 230, 0.34)", basePrice: 492 },
  voidGas: { name: "Void Gas", color: "#8ff5d8", glow: "rgba(143, 245, 216, 0.45)", basePrice: 268, requiredUpgrade: "gasHarvester" }
};

const REFINERY_RECIPES = [
  { id: "steel", inputGoodId: "ore", outputGoodId: "refinedOre", inputUnits: 2, outputUnits: 1, fee: 18 },
  { id: "auric", inputGoodId: "gold", outputGoodId: "refinedGold", inputUnits: 2, outputUnits: 1, fee: 36 },
  { id: "iridium", inputGoodId: "iridium", outputGoodId: "refinedIridium", inputUnits: 2, outputUnits: 1, fee: 42 }
];

const UPGRADE_ORDER = [
  "cargoPod",
  "fuelTank",
  "engineTuning",
  "scannerArray",
  "afterburner",
  "armorPlating",
  "coilgunMount",
  "fighterDroneBay",
  "siegeCannons",
  "tractorBeam",
  "surveySuite",
  "surveyDrones",
  "signalLab",
  "miningLance",
  "extractionRig",
  "autoExtractor",
  "cargoSpine",
  "deepCoreLance",
  "tradeRelay",
  "brokerSuite",
  "commandCore",
  "gasHarvester",
  "oreFractureLaser",
  "refineryBargeHull"
];
const MINING_RANGE = 120;
const MINING_MAX_SPEED = 8;
const ORBIT_RANGE = 128;
const ORBIT_SPEED = -0.55;
const ORBIT_RANGE_PRESETS = {
  tight: 74,
  standard: ORBIT_RANGE,
  wide: 182
};
const SURVEY_SCAN_RANGE_FACTOR = 0.92;
const SURVEY_BASE_DURATION = 1.9;
const SCAN_STRENGTH_MIN = 0.55;
const SCAN_STRENGTH_MAX = 0.95;
const DEFAULT_SFX_VOLUME = 0.05;
const MIN_ZOOM = 0.75;
const MAX_ZOOM = 1.8;
const PLAYER_SHOT_SPEED = 720;
const PIRATE_SHOT_SPEED = 460;
const PLAYER_FIRE_COOLDOWN = 0.28;
const LOOT_SCOOP_RANGE = 100;
const RESCUE_TOW_SPEED = 210;
const RESCUE_FUEL_GRANT = 28;
const RESCUE_BASE_COST = 180;
const CONTRACTOR_HIRE_BASE_COST = 1800;
const CONTRACTOR_MAX_COUNT = 3;
const CONTRACTOR_CYCLE_TIME = 18;
const COOP_BONUS_RANGE = 360;
const COOP_BONUS_PER_ALLY = 0.15;
const MULTIPLAYER_SYNC_INTERVAL = 0.35;
const MULTIPLAYER_STALE_SECONDS = 6;
const PDS_RANGE = 720;
const STATION_SAFE_RADIUS = 420;
const PIRATE_RESOURCE_GUARD_CHANCE = 0.05;
const MUSIC_VOLUME_DEFAULT = 0.15;
const MUSIC_PLAYLIST = [
  {
    title: "Escape",
    src: "assets/audio/Audiio_Digital%20Moss_Escape_Nosa%20sifu.wav"
  },
  {
    title: "Heder",
    src: "assets/audio/Audiio_Digital%20Moss_Heder_Heder.wav"
  },
  {
    title: "Consequence",
    src: "assets/audio/Audiio_EXTENND_EXTENND_CONSEQUENCE_Instrumental.wav"
  },
  {
    title: "Dustlight",
    src: "assets/audio/Audiio_Francesco-Siano_Dustlight_Dustlight.wav"
  },
  {
    title: "Southern Cross",
    src: "assets/audio/Audiio_Genelex_Southern-Cross_Southern-Cross_Instrumental.wav"
  },
  {
    title: "Inwards",
    src: "assets/audio/Audiio_Guzer_Guzer_Inwards_Instrumental.wav"
  }
];

const UPGRADE_DEFS = {
  cargoPod: {
    name: "Cargo Pod",
    cost: 1500,
    category: "Industrial",
    description: "+4 cargo capacity",
    installLimit: 10,
    shipTypes: ["hauler", "mining"],
    apply(player) {
      player.cargoCapacity += 100;
    }
  },
  fuelTank: {
    name: "Extended Fuel Tank",
    cost: 360,
    category: "Utility",
    description: "+35 max fuel",
    apply(player) {
      player.fuelCapacity += 35;
      player.fuel = Math.min(player.fuel + 20, player.fuelCapacity);
    }
  },
  engineTuning: {
    name: "Engine Tuning",
    cost: 520,
    category: "Propulsion",
    description: "+18% thrust efficiency",
    apply(player) {
      player.enginePower *= 1.18;
    }
  },
  scannerArray: {
    name: "Scanner Array",
    cost: 440,
    category: "Electronics",
    description: "+110 scan range",
    shipTypes: ["explorer"],
    apply(player) {
      player.scannerRange += 110;
    }
  },
  afterburner: {
    name: "Afterburner Pack",
    cost: 640,
    category: "Propulsion",
    description: "+26% thrust and tighter handling",
    apply(player) {
      player.enginePower *= 1.26;
    }
  },
  armorPlating: {
    name: "Armor Plating",
    cost: 610,
    category: "Defense",
    description: "+35 max hull and field repairs",
    apply(player) {
      player.maxHull += 35;
      player.hull = Math.min(player.maxHull, player.hull + 25);
    }
  },
  coilgunMount: {
    name: "Coilgun Mount",
    cost: 690,
    category: "Combat",
    description: "+14 damage and faster fire cycle",
    shipTypes: ["combat"],
    apply(player) {
      player.weaponDamage += 14;
      player.fireCooldownDuration = Math.max(0.16, player.fireCooldownDuration - 0.08);
    }
  },
  tractorBeam: {
    name: "Tractor Beam",
    cost: 540,
    category: "Utility",
    description: "+70 scoop range and pulls nearby loot",
    apply(player) {
      player.scoopRange += 70;
    }
  },
  surveySuite: {
    name: "Survey Suite",
    cost: 580,
    category: "Electronics",
    description: "+60 scan range and faster mining cycle",
    shipTypes: ["explorer"],
    apply(player) {
      player.scannerRange += 60;
      state.miningDuration = Math.max(1.6, state.miningDuration - 0.8);
    }
  },
  miningLance: {
    name: "Mining Lance",
    cost: 640,
    category: "Industrial",
    description: "+100 mining range and faster extraction",
    installLimit: 3,
    shipTypes: ["mining"],
    apply(player) {
      player.miningRange += 100;
      state.miningDuration = Math.max(1.4, state.miningDuration - 0.55);
    }
  },
  extractionRig: {
    name: "Extraction Rig",
    cost: 760,
    category: "Industrial",
    description: "+1 yield, +25 mining range, steadier drilling",
    shipTypes: ["mining"],
    apply(player) {
      player.miningYield += 1;
      player.miningRange += 25;
      player.miningMaxSpeed += 1.4;
    }
  },
  autoExtractor: {
    name: "Auto Extractor",
    cost: 2580,
    category: "Industrial",
    description: "Auto-starts mining cycles and holds locks more easily",
    shipTypes: ["mining"],
    apply(player) {
      player.miningMaxSpeed += 1.2;
      state.miningDuration = Math.max(1.25, state.miningDuration - 0.2);
    }
  },
  cargoSpine: {
    name: "Cargo Spine",
    cost: 1600,
    category: "Industrial",
    description: "+18 cargo capacity",
    installLimit: 2,
    minFleetTier: 2,
    shipTypes: ["hauler", "mining"],
    apply(player) {
      player.cargoCapacity += 18;
    }
  },
  deepCoreLance: {
    name: "Deep Core Lance",
    cost: 1750,
    category: "Industrial",
    description: "+140 mining range and +1 yield",
    installLimit: 2,
    minFleetTier: 2,
    shipTypes: ["mining"],
    apply(player) {
      player.miningRange += 140;
      player.miningYield += 1;
    }
  },
  gasHarvester: {
    name: "Gas Harvester",
    cost: 1480,
    category: "Industrial",
    description: "Unlocks gas extraction and steadier volatile mining",
    minFleetTier: 2,
    shipTypes: ["mining"],
    apply(player) {
      player.miningMaxSpeed += 1.8;
    }
  },
  oreFractureLaser: {
    name: "Ore Fracture Laser",
    cost: 1520,
    category: "Industrial",
    description: "Unlocks gold vein mining and boosts ore cutting",
    minFleetTier: 2,
    shipTypes: ["mining"],
    apply(player) {
      player.miningYield += 1;
    }
  },
  fighterDroneBay: {
    name: "Fighter Drone Bay",
    cost: 1420,
    category: "Combat",
    description: "Interceptor-only drone rack for wider combat coverage",
    minFleetTier: 2,
    shipTypes: ["combat"],
    apply(player) {
      player.weaponDamage += 10;
      player.fireCooldownDuration = Math.max(0.14, player.fireCooldownDuration - 0.03);
    }
  },
  siegeCannons: {
    name: "Siege Cannons",
    cost: 1680,
    category: "Combat",
    description: "Heavier interceptor guns with stronger alpha strikes",
    minFleetTier: 2,
    shipTypes: ["combat"],
    apply(player) {
      player.weaponDamage += 18;
    }
  },
  surveyDrones: {
    name: "Survey Drones",
    cost: 1320,
    category: "Electronics",
    description: "Explorer-only telemetry drones for faster payouts",
    minFleetTier: 2,
    shipTypes: ["explorer"],
    apply(player) {
      player.scannerRange += 80;
    }
  },
  signalLab: {
    name: "Signal Lab",
    cost: 1490,
    category: "Electronics",
    description: "Explorer-only signal processor for richer survey contracts",
    minFleetTier: 2,
    shipTypes: ["explorer"],
    apply(player) {
      player.scannerRange += 55;
    }
  },
  tradeRelay: {
    name: "Trade Relay",
    cost: 1380,
    category: "Operations",
    description: "Hauler-only market uplink for stronger trading operations",
    minFleetTier: 2,
    shipTypes: ["hauler"],
    apply(player) {
      player.cargoCapacity += 8;
    }
  },
  brokerSuite: {
    name: "Broker Suite",
    cost: 1540,
    category: "Operations",
    description: "Hauler-only commerce suite that boosts route execution",
    minFleetTier: 2,
    shipTypes: ["hauler"],
    apply(player) {
      player.fuelCapacity += 12;
    }
  },
  commandCore: {
    name: "Command Core",
    cost: 2100,
    category: "Operations",
    description: "+2 contractor cap and command uplink",
    minFleetTier: 3,
    apply() { }
  },
  refineryBargeHull: {
    name: "Refinery Barge Hull",
    cost: 2400,
    category: "Hull",
    description: "Tier 2 mining hull | 164 standard cargo and refinery frame",
    minFleetTier: 2,
    shipType: "mining",
    apply(player) {
      player.cargoCapacity = Math.max(player.cargoCapacity, 164);
      player.fuelCapacity = Math.max(player.fuelCapacity, 152);
      player.fuel = Math.min(player.fuelCapacity, Math.max(player.fuel, 152));
      player.miningRange += 40;
    }
  }
};

const STATIONS = [
  {
    id: "prospect",
    name: "Prospect Haven",
    x: 0,
    y: 0,
    radius: 78,
    hue: "#7bd8ff",
    fuelPrice: 4,
    repairPrice: 3,
    market: { ore: 1.0, refinedOre: 1.12, salvage: 1.05, data: 0.9, fuelCells: 1.1, gold: 1.18, refinedGold: 1.16, gas: 0.94, iridium: 1.32, refinedIridium: 1.18, voidGas: 1.38 },
    upgrades: ["cargoPod", "fuelTank", "tractorBeam", "tradeRelay", "brokerSuite"]
  },
  {
    id: "cinder",
    name: "Cinder Exchange",
    x: 1180,
    y: -620,
    radius: 72,
    hue: "#ffcb77",
    fuelPrice: 5,
    repairPrice: 4,
    market: { ore: 1.35, refinedOre: 1.08, salvage: 0.88, data: 0.96, fuelCells: 0.92, gold: 0.84, refinedGold: 1.22, gas: 1.2, iridium: 1.08, refinedIridium: 1.06, voidGas: 0.82 },
    upgrades: ["engineTuning", "afterburner", "armorPlating", "coilgunMount", "fighterDroneBay", "siegeCannons"]
  },
  {
    id: "meridian",
    name: "Meridian Port",
    x: -1460,
    y: 980,
    radius: 82,
    hue: "#83e6a3",
    fuelPrice: 6,
    repairPrice: 4,
    market: { ore: 0.82, refinedOre: 1.26, salvage: 1.15, data: 1.4, fuelCells: 1.0, gold: 1.42, refinedGold: 1.1, gas: 0.86, iridium: 0.92, refinedIridium: 1.34, voidGas: 1.26 },
    upgrades: ["fuelTank", "cargoPod", "armorPlating", "miningLance", "extractionRig", "autoExtractor", "cargoSpine", "refineryBargeHull"]
  },
  {
    id: "vault",
    name: "Vault Spindle",
    x: 1640,
    y: 1140,
    radius: 88,
    hue: "#b89dff",
    fuelPrice: 7,
    repairPrice: 5,
    market: { ore: 0.92, refinedOre: 1.18, salvage: 0.96, data: 1.28, fuelCells: 1.18, gold: 1.46, refinedGold: 1.3, gas: 1.14, iridium: 1.38, refinedIridium: 1.26, voidGas: 1.5 },
    upgrades: ["scannerArray", "surveySuite", "surveyDrones", "signalLab", "deepCoreLance", "gasHarvester", "oreFractureLaser"]
  },
  {
    id: "harrow",
    name: "Harrow Dock",
    x: -1980,
    y: -980,
    radius: 86,
    hue: "#ff8f8f",
    fuelPrice: 5,
    repairPrice: 5,
    market: { ore: 1.24, refinedOre: 1.04, salvage: 1.28, data: 0.86, fuelCells: 0.96, gold: 1.08, refinedGold: 1.18, gas: 1.32, iridium: 1.12, refinedIridium: 1.14, voidGas: 1.18 },
    upgrades: ["armorPlating", "coilgunMount", "fighterDroneBay", "siegeCannons", "commandCore"]
  }
];

const state = {
  player: {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: -Math.PI / 2,
    hull: 100,
    maxHull: 100,
    fuel: 90,
    fuelCapacity: 90,
    cargoCapacity: 10,
    scannerRange: 320,
    miningRange: MINING_RANGE,
    miningMaxSpeed: MINING_MAX_SPEED,
    miningYield: 1,
    enginePower: 24,
    weaponDamage: 24,
    fireCooldownDuration: PLAYER_FIRE_COOLDOWN,
    pdsMode: 0,
    scoopRange: LOOT_SCOOP_RANGE,
    throttle: 0.25,
    zoom: 1.15,
    credits: 900,
    weaponCooldown: 0,
    rescueCooldown: 0,
    inventory: { ore: 0, refinedOre: 0, salvage: 0, data: 0, fuelCells: 0, gold: 0, refinedGold: 0, gas: 0, iridium: 0, refinedIridium: 0, voidGas: 0 },
    upgrades: []
  },
  stars: [],
  resourceNodes: [],
  npcShips: [],
  pirates: [],
  projectiles: [],
  lootDrops: [],
  dockedStationId: "prospect",
  nearestStationId: "prospect",
  activeResourceId: null,
  miningTargetId: null,
  miningProgress: 0,
  miningDuration: 2.8,
  isMiningActive: false,
  orbitTargetId: null,
  orbitDistance: ORBIT_RANGE,
  orbitAngle: 0,
  worldSeed: null,
  stationTerminalOpen: false,
  uiDirty: true,
  tutorialCollapsed: false,
  marketCollapsed: true,
  upgradesCollapsed: true,
  starterShipId: null,
  rescue: {
    active: false,
    stationId: null,
    cost: 0
  },
  tradeRoute: {
    active: false,
    stationAId: null,
    stationBId: null,
    nextStationId: null,
    buyGoodId: null
  },
  contractors: [],
  surveyedNodeIds: new Set(),
  currentSurveyNodeId: null,
  surveyProgress: 0,
  isScanning: false,
  scanStrength: 0,
  music: {
    index: 0,
    unlocked: false,
    playing: false,
    volume: MUSIC_VOLUME_DEFAULT
  },
  sfx: {
    volume: DEFAULT_SFX_VOLUME
  },
  autopilot: {
    active: false,
    stationId: null,
    targetType: null,
    targetId: null,
    command: null,
    orbitDistance: ORBIT_RANGE
  },
  contextMenu: {
    visible: false,
    resourceId: null,
    x: 0,
    y: 0
  },
  multiplayer: {
    enabled: location.protocol.startsWith("http"),
    playerId: `pilot-${Math.random().toString(36).slice(2, 10)}`,
    playerName: "Pilot",
    roomId: null,
    status: location.protocol.startsWith("http") ? "Local server ready." : "Run through the local server to enable co-op.",
    peers: [],
    syncTimer: 0,
    lastSnapshotAt: 0,
    pendingNodeUpdates: {},
    connectionError: false
  },
  log: [],
  lastDockToggleAt: 0
};

const keys = new Set();
let lastFrame = performance.now();
const musicPlayer = new Audio();
musicPlayer.preload = "auto";
musicPlayer.volume = MUSIC_VOLUME_DEFAULT;

const miningLoopPlayer = new Audio("assets/sfx/Mining/Audiio_AMBSci_SCI_FI_SPACE_Buzzing_Machine_02.wav");
miningLoopPlayer.preload = "auto";
miningLoopPlayer.loop = true;
miningLoopPlayer.volume = DEFAULT_SFX_VOLUME;

function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

function createSeededRandom(seedInput) {
  let seed = 0;
  const text = String(seedInput ?? "starfreight");
  for (let index = 0; index < text.length; index += 1) {
    seed = (seed * 31 + text.charCodeAt(index)) >>> 0;
  }
  if (seed === 0) {
    seed = 0x6d2b79f5;
  }

  return () => {
    seed += 0x6d2b79f5;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizeRoomCode(value) {
  return (value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 10);
}

function getMultiplayerApiBase() {
  return `${location.origin}/api`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function cargoUsed() {
  return Object.values(state.player.inventory).reduce((sum, value) => sum + value, 0);
}

function getStationById(stationId) {
  return STATIONS.find((station) => station.id === stationId);
}

function getDockedStation() {
  return state.dockedStationId ? getStationById(state.dockedStationId) : null;
}

function getNearestStation() {
  const playerPoint = { x: state.player.x, y: state.player.y };
  let nearest = STATIONS[0];
  let bestDistance = distance(playerPoint, nearest);

  STATIONS.slice(1).forEach((station) => {
    const candidateDistance = distance(playerPoint, station);
    if (candidateDistance < bestDistance) {
      nearest = station;
      bestDistance = candidateDistance;
    }
  });

  state.nearestStationId = nearest.id;
  return { station: nearest, distance: bestDistance };
}

function marketPrice(station, goodId) {
  return Math.round(GOODS[goodId].basePrice * station.market[goodId]);
}

function getBestTradeGood(fromStation, toStation) {
  return Object.keys(GOODS)
    .map((goodId) => ({
      goodId,
      margin: marketPrice(toStation, goodId) - marketPrice(fromStation, goodId)
    }))
    .sort((a, b) => b.margin - a.margin)[0];
}

function clearTradeRoute(silent = false) {
  state.tradeRoute.active = false;
  state.tradeRoute.stationAId = null;
  state.tradeRoute.stationBId = null;
  state.tradeRoute.nextStationId = null;
  state.tradeRoute.buyGoodId = null;
  if (!silent) {
    addLog("Automated trade route disengaged.");
  }
}

function engageTradeRoute(destinationStationId) {
  const originStation = getDockedStation();
  const destinationStation = getStationById(destinationStationId);
  if (!originStation || !destinationStation || originStation.id === destinationStation.id) {
    return;
  }

  const bestTrade = getBestTradeGood(originStation, destinationStation);
  if (!bestTrade || bestTrade.margin <= 0) {
    addLog(`No profitable outbound route from ${originStation.name} to ${destinationStation.name}.`);
    return;
  }

  state.tradeRoute.active = true;
  state.tradeRoute.stationAId = originStation.id;
  state.tradeRoute.stationBId = destinationStation.id;
  state.tradeRoute.nextStationId = destinationStation.id;
  state.tradeRoute.buyGoodId = bestTrade.goodId;
  addLog(`Auto-trade route armed: ${originStation.name} -> ${destinationStation.name} on ${GOODS[bestTrade.goodId].name}.`);
}

function prepareTradeLeg(currentStation, destinationStation) {
  const bestTrade = getBestTradeGood(currentStation, destinationStation);
  if (!bestTrade || bestTrade.margin <= 0) {
    clearTradeRoute();
    addLog(`Trade route stalled. No profitable cargo to ${destinationStation.name}.`);
    return false;
  }

  state.tradeRoute.buyGoodId = bestTrade.goodId;
  while (state.player.fuel < state.player.fuelCapacity && state.player.credits >= currentStation.fuelPrice) {
    buyFuel();
    if (state.player.fuel >= state.player.fuelCapacity) {
      break;
    }
  }
  sellAllCargo();
  buyMax(bestTrade.goodId);
  if (state.player.inventory[bestTrade.goodId] <= 0) {
    clearTradeRoute();
    addLog("Trade route halted. Could not load outbound cargo.");
    return false;
  }

  state.tradeRoute.nextStationId = destinationStation.id;
  return true;
}

function runTradeRouteDocking(station) {
  if (!state.tradeRoute.active) {
    return;
  }

  if (![state.tradeRoute.stationAId, state.tradeRoute.stationBId].includes(station.id)) {
    return;
  }

  const nextStationId = station.id === state.tradeRoute.stationAId ? state.tradeRoute.stationBId : state.tradeRoute.stationAId;
  const nextStation = getStationById(nextStationId);
  if (!nextStation) {
    clearTradeRoute();
    return;
  }

  if (!prepareTradeLeg(station, nextStation)) {
    markUiDirty();
    return;
  }

  const tradeGood = state.tradeRoute.buyGoodId;
  addLog(`Trade convoy loaded ${GOODS[tradeGood].name}. Departing for ${nextStation.name}.`);
  undock();
  setAutopilotToStation(nextStation.id);
}

function getCargoSpaceLeft() {
  return state.player.cargoCapacity - cargoUsed();
}

function getNearestStationToPoint(point) {
  let nearest = STATIONS[0];
  let bestDistance = distance(point, nearest);

  STATIONS.slice(1).forEach((station) => {
    const candidateDistance = distance(point, station);
    if (candidateDistance < bestDistance) {
      nearest = station;
      bestDistance = candidateDistance;
    }
  });

  return { station: nearest, distance: bestDistance };
}

function isNearAnyStation(point, minDistance = STATION_SAFE_RADIUS) {
  return STATIONS.some((station) => distance(point, station) < station.radius + minDistance);
}

function addLog(message) {
  state.log.unshift({ message, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
  state.log = state.log.slice(0, 8);
  state.uiDirty = true;
}

function setThrottle(delta) {
  state.player.throttle = clamp(state.player.throttle + delta, 0.1, 1);
  addLog(`Throttle set to ${Math.round(state.player.throttle * 100)}%.`);
}

function setZoom(delta) {
  state.player.zoom = clamp(state.player.zoom + delta, MIN_ZOOM, MAX_ZOOM);
  addLog(`Camera zoom set to ${Math.round(state.player.zoom * 100)}%.`);
}

function markUiDirty() {
  state.uiDirty = true;
}

function normalizeAngle(angle) {
  let value = angle;
  while (value > Math.PI) value -= Math.PI * 2;
  while (value < -Math.PI) value += Math.PI * 2;
  return value;
}

function getCargoManifestText() {
  const manifest = Object.entries(state.player.inventory)
    .filter(([, amount]) => amount > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([goodId, amount]) => `${GOODS[goodId].name} x${amount}`);
  return manifest.length ? manifest.join(" | ") : "Hold empty";
}

function getActivePeers() {
  const cutoff = Date.now() - MULTIPLAYER_STALE_SECONDS * 1000;
  return state.multiplayer.peers.filter((peer) => peer.updatedAt >= cutoff);
}

function getNearbyAllies(range = COOP_BONUS_RANGE) {
  return getActivePeers().filter((peer) => distance(state.player, peer) <= range);
}

function getCoopBonusMultiplier() {
  const allyCount = Math.min(2, getNearbyAllies().length);
  return 1 + allyCount * COOP_BONUS_PER_ALLY;
}

function getRequiredUpgradeForGood(goodId) {
  return GOODS[goodId]?.requiredUpgrade || null;
}

function hasMiningAccessForGood(goodId) {
  const requirement = getRequiredUpgradeForGood(goodId);
  return !requirement || state.player.upgrades.includes(requirement);
}

function syncMusicTrack() {
  const track = MUSIC_PLAYLIST[state.music.index];
  if (!track) {
    return;
  }

  if (!musicPlayer.src || !musicPlayer.src.endsWith(track.src)) {
    musicPlayer.src = track.src;
    musicPlayer.load();
  }
  musicPlayer.volume = state.music.volume;
  miningLoopPlayer.volume = state.sfx.volume;
  ui.musicTitleValue.textContent = track.title;
  ui.musicVolumeSlider.value = Math.round(state.music.volume * 100);
  ui.musicVolumeValue.textContent = `${Math.round(state.music.volume * 100)}%`;
  ui.sfxVolumeSlider.value = Math.round(state.sfx.volume * 100);
  ui.sfxVolumeValue.textContent = `${Math.round(state.sfx.volume * 100)}%`;
  ui.musicToggleButton.textContent = state.music.playing ? "Pause" : "Play";
}

async function playMusic() {
  syncMusicTrack();
  try {
    await musicPlayer.play();
    state.music.playing = true;
    syncMusicTrack();
  } catch (_error) {
    state.music.playing = false;
    syncMusicTrack();
  }
}

function pauseMusic() {
  musicPlayer.pause();
  state.music.playing = false;
  syncMusicTrack();
}

async function playMiningLoop() {
  miningLoopPlayer.volume = state.sfx.volume;
  try {
    if (miningLoopPlayer.paused) {
      await miningLoopPlayer.play();
    }
  } catch (_error) {
    // Ignore autoplay or rapid state-change errors; the next valid interaction will retry.
  }
}

function pauseMiningLoop() {
  if (!miningLoopPlayer.paused) {
    miningLoopPlayer.pause();
  }
  if (miningLoopPlayer.currentTime > 0.08) {
    miningLoopPlayer.currentTime = 0;
  }
}

function syncMiningLoop() {
  if (!state.music.unlocked || !state.isMiningActive || state.dockedStationId || state.rescue.active) {
    pauseMiningLoop();
    return;
  }

  playMiningLoop();
}

function unlockMusicPlayback() {
  if (state.music.unlocked) {
    return;
  }

  state.music.unlocked = true;
  playMusic();
}

function toggleMusic() {
  unlockMusicPlayback();
  if (state.music.playing) {
    pauseMusic();
    return;
  }
  playMusic();
}

function nextMusicTrack() {
  state.music.index = (state.music.index + 1) % MUSIC_PLAYLIST.length;
  if (state.music.playing || state.music.unlocked) {
    playMusic();
    return;
  }
  syncMusicTrack();
}

function setMusicVolume(volumePercent) {
  state.music.volume = clamp(volumePercent / 100, 0, 1);
  musicPlayer.volume = state.music.volume;
  syncMusicTrack();
}

function setSfxVolume(volumePercent) {
  state.sfx.volume = clamp(volumePercent / 100, 0, 1);
  miningLoopPlayer.volume = state.sfx.volume;
  syncMusicTrack();
}

async function multiplayerRequest(path, options = {}) {
  const response = await fetch(`${getMultiplayerApiBase()}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed (${response.status})`);
  }

  return response.json();
}

function getPlayerName() {
  return (ui.playerNameInput.value || "Pilot").trim().slice(0, 18) || "Pilot";
}

function getPlayerSnapshot() {
  return {
    id: state.multiplayer.playerId,
    name: state.multiplayer.playerName,
    shipType: state.starterShipId || "unassigned",
    x: state.player.x,
    y: state.player.y,
    angle: state.player.angle,
    vx: state.player.vx,
    vy: state.player.vy,
    dockedStationId: state.dockedStationId,
    hull: state.player.hull,
    maxHull: state.player.maxHull,
    cargoUsed: cargoUsed(),
    cargoCapacity: state.player.cargoCapacity,
    miningActive: state.isMiningActive,
    updatedAt: Date.now()
  };
}

function applySharedNodeState(sharedNodes = {}) {
  if (!sharedNodes || typeof sharedNodes !== "object") {
    return;
  }

  state.resourceNodes = state.resourceNodes
    .map((node) => {
      const patch = sharedNodes[node.id];
      if (!patch) {
        return node;
      }

      return {
        ...node,
        quantity: Math.max(0, Math.min(node.maxQuantity, patch.quantity))
      };
    })
    .filter((node) => node.quantity > 0);

  if (state.activeResourceId && !state.resourceNodes.some((node) => node.id === state.activeResourceId)) {
    state.activeResourceId = null;
  }

  if (state.miningTargetId && !state.resourceNodes.some((node) => node.id === state.miningTargetId)) {
    state.miningTargetId = null;
    state.isMiningActive = false;
    state.miningProgress = 0;
  }
}

function queueNodeSync(nodeId, quantity) {
  state.multiplayer.pendingNodeUpdates[nodeId] = { quantity };
}

async function createMultiplayerRoom() {
  if (!state.multiplayer.enabled) {
    addLog("Run this build through the local server to enable co-op rooms.");
    return;
  }

  try {
    state.multiplayer.playerName = getPlayerName();
    const data = await multiplayerRequest("/rooms", {
      method: "POST",
      body: JSON.stringify({
        playerId: state.multiplayer.playerId,
        name: state.multiplayer.playerName
      })
    });
    state.multiplayer.roomId = data.roomId;
    state.worldSeed = data.seed;
    ui.roomIdInput.value = data.roomId;
    state.multiplayer.status = `Room ${data.roomId} live. Share the code with your wingmate.`;
    state.multiplayer.connectionError = false;
    spawnWorld(data.seed);
    markUiDirty();
    addLog(`Co-op room ${data.roomId} opened.`);
    await syncMultiplayer(true);
  } catch (error) {
    state.multiplayer.status = "Local room server unavailable.";
    state.multiplayer.connectionError = true;
    addLog("Unable to create a co-op room. Start the local server first.");
  }
}

async function joinMultiplayerRoom() {
  if (!state.multiplayer.enabled) {
    addLog("Run this build through the local server to enable co-op rooms.");
    return;
  }

  const roomId = normalizeRoomCode(ui.roomIdInput.value);
  if (!roomId) {
    addLog("Enter a room code first.");
    return;
  }

  try {
    state.multiplayer.playerName = getPlayerName();
    const data = await multiplayerRequest(`/rooms/${roomId}/join`, {
      method: "POST",
      body: JSON.stringify({
        playerId: state.multiplayer.playerId,
        name: state.multiplayer.playerName
      })
    });
    state.multiplayer.roomId = data.roomId;
    state.worldSeed = data.seed;
    ui.roomIdInput.value = data.roomId;
    state.multiplayer.status = `Joined room ${data.roomId}.`;
    state.multiplayer.connectionError = false;
    spawnWorld(data.seed);
    applySharedNodeState(data.nodes);
    markUiDirty();
    addLog(`Linked into co-op room ${data.roomId}.`);
    await syncMultiplayer(true);
  } catch (_error) {
    state.multiplayer.status = "Unable to join that room.";
    state.multiplayer.connectionError = true;
    addLog("Join failed. Check the room code and make sure the server is running.");
  }
}

async function leaveMultiplayerRoom() {
  if (!state.multiplayer.roomId) {
    return;
  }

  const roomId = state.multiplayer.roomId;
  try {
    await multiplayerRequest(`/rooms/${roomId}/leave`, {
      method: "POST",
      body: JSON.stringify({ playerId: state.multiplayer.playerId })
    });
  } catch (_error) {
    // Best effort; local state still resets cleanly.
  }

  state.multiplayer.roomId = null;
  state.multiplayer.peers = [];
  state.multiplayer.pendingNodeUpdates = {};
  state.multiplayer.status = "Returned to solo flight.";
  ui.roomIdInput.value = "";
  markUiDirty();
  addLog(`Disconnected from room ${roomId}.`);
}

async function syncMultiplayer(force = false) {
  if (!state.multiplayer.roomId || !state.multiplayer.enabled || !state.starterShipId) {
    return;
  }

  if (!force && state.multiplayer.syncTimer < MULTIPLAYER_SYNC_INTERVAL) {
    return;
  }

  state.multiplayer.syncTimer = 0;
  state.multiplayer.playerName = getPlayerName();

  try {
    const data = await multiplayerRequest(`/rooms/${state.multiplayer.roomId}/sync`, {
      method: "POST",
      body: JSON.stringify({
        playerId: state.multiplayer.playerId,
        name: state.multiplayer.playerName,
        snapshot: getPlayerSnapshot(),
        nodes: state.multiplayer.pendingNodeUpdates
      })
    });
    state.multiplayer.peers = data.players
      .filter((peer) => peer.id !== state.multiplayer.playerId)
      .map((peer) => ({ ...peer, updatedAt: peer.updatedAt || Date.now() }));
    applySharedNodeState(data.nodes);
    state.multiplayer.status = data.players.length > 1
      ? `Room ${data.roomId} linked with ${data.players.length - 1} wingmate${data.players.length > 2 ? "s" : ""}.`
      : `Room ${data.roomId} waiting for another pilot.`;
    state.multiplayer.pendingNodeUpdates = {};
    state.multiplayer.connectionError = false;
    markUiDirty();
  } catch (_error) {
    state.multiplayer.connectionError = true;
    state.multiplayer.status = "Link unstable. Retrying room sync...";
  }
}

function getFleetTier() {
  const upgrades = state.player.upgrades.length;
  const credits = state.player.credits;
  if (upgrades >= 12 || credits >= 28000 || getUpgradeInstallCount("cargoSpine") > 0 || getUpgradeInstallCount("refineryBargeHull") > 0 || state.contractors.length >= 4) {
    return 3;
  }
  if (upgrades >= 6 || credits >= 9000 || state.contractors.length >= 2) {
    return 2;
  }
  return 1;
}

function getContractorMaxCount() {
  return CONTRACTOR_MAX_COUNT + (getFleetTier() - 1) * 2 + getUpgradeInstallCount("commandCore") * 2;
}

function getContractorHireCost() {
  return Math.round(CONTRACTOR_HIRE_BASE_COST * (1 + state.contractors.length * 0.45));
}

function getCrewRoleProfile() {
  switch (state.starterShipId) {
    case "hauler":
      return {
        roleLabel: "Trader",
        rosterLabel: "Active Traders",
        hireLabel: "Hire Trader",
        description: "Hire traders to run station-to-station market loops while the game stays open.",
        createContractor(station) {
          const focusGoodId = Object.keys(GOODS).sort((a, b) => marketPrice(station, b) - marketPrice(station, a))[0] || "refinedOre";
          return {
            focusGoodId,
            payout: Math.round(randomRange(150, 230) + marketPrice(station, focusGoodId) * 1.3 + state.contractors.length * 26),
            cycleTime: CONTRACTOR_CYCLE_TIME + randomRange(-2, 1.5),
            report: (contractor) => `${contractor.stationName} traders moved ${GOODS[contractor.focusGoodId].name} for ${contractor.payout} cr.`
          };
        }
      };
    case "combat":
      return {
        roleLabel: "Mercenary",
        rosterLabel: "Active Mercs",
        hireLabel: "Hire Merc",
        description: "Hire mercenary wings to sweep pirate contacts and collect off-screen bounties.",
        createContractor(_station) {
          return {
            focusGoodId: "salvage",
            payout: Math.round(randomRange(180, 280) + state.contractors.length * 34),
            cycleTime: CONTRACTOR_CYCLE_TIME + randomRange(-3, 0.5),
            report: (contractor) => `${contractor.stationName} mercs cleared a pirate contact for ${contractor.payout} cr in bounties.`
          };
        }
      };
    case "explorer":
      return {
        roleLabel: "Surveyor",
        rosterLabel: "Survey Teams",
        hireLabel: "Hire Surveyor",
        description: "Hire survey teams to chart signatures and sell telemetry packages while the game stays open.",
        createContractor(_station) {
          return {
            focusGoodId: "data",
            payout: Math.round(randomRange(140, 235) + state.contractors.length * 22),
            cycleTime: CONTRACTOR_CYCLE_TIME + randomRange(-2.5, 1),
            report: (contractor) => `${contractor.stationName} survey teams sold telemetry on ${GOODS[contractor.focusGoodId].name} for ${contractor.payout} cr.`
          };
        }
      };
    default:
      return {
        roleLabel: "Miner",
        rosterLabel: "Active Miners",
        hireLabel: "Hire Miner",
        description: "Hire miners to run belts and auto-sell while the game stays open.",
        createContractor(station) {
          const focusGoodId = ["gold", "iridium", "ore", "gas"]
            .sort((a, b) => marketPrice(station, b) - marketPrice(station, a))[0] || "ore";
          return {
            focusGoodId,
            payout: Math.round(randomRange(120, 190) + station.market.gold * 18 + state.contractors.length * 24),
            cycleTime: CONTRACTOR_CYCLE_TIME + randomRange(-2.5, 2.5),
            report: (contractor) => `${contractor.stationName} miners sold ${GOODS[contractor.focusGoodId].name} for ${contractor.payout} cr.`
          };
        }
      };
  }
}

function getContractorCycleIncome() {
  return state.contractors.reduce((sum, contractor) => sum + contractor.payout, 0);
}

function updateContractors(dt) {
  if (!state.contractors.length) {
    return;
  }

  state.contractors.forEach((contractor) => {
    contractor.progress += dt;
    if (contractor.progress < contractor.cycleTime) {
      return;
    }

    contractor.progress = 0;
    contractor.totalEarned += contractor.payout;
    state.player.credits += contractor.payout;
    addLog(contractor.report);
  });
}

function hireContractor() {
  const station = getDockedStation();
  if (!station) {
    addLog("Dock before hiring station crew.");
    return;
  }

  if (state.contractors.length >= getContractorMaxCount()) {
    addLog("Contract roster is already full.");
    return;
  }

  const hireCost = getContractorHireCost();
  if (state.player.credits < hireCost) {
    addLog("Insufficient credits to hire a contractor crew.");
    return;
  }

  const roleProfile = getCrewRoleProfile();
  const contractTemplate = roleProfile.createContractor(station);
  state.player.credits -= hireCost;
  state.contractors.push({
    id: `contractor-${Date.now()}-${state.contractors.length}`,
    stationId: station.id,
    stationName: station.name,
    payout: contractTemplate.payout,
    cycleTime: contractTemplate.cycleTime,
    progress: randomRange(0, 6),
    focusGoodId: contractTemplate.focusGoodId,
    totalEarned: 0,
    role: roleProfile.roleLabel,
    report: contractTemplate.report({
      stationName: station.name,
      payout: contractTemplate.payout,
      focusGoodId: contractTemplate.focusGoodId
    })
  });
  addLog(`Hired a ${roleProfile.roleLabel.toLowerCase()} crew at ${station.name} for ${hireCost} cr.`);
  markUiDirty();
}

function getUpgradeShipCompatibility(upgrade) {
  if (upgrade.shipTypes?.length) {
    return upgrade.shipTypes.includes(state.starterShipId);
  }
  if (upgrade.shipType) {
    return upgrade.shipType === state.starterShipId;
  }
  return true;
}

function getUpgradeShipRequirementText(upgrade) {
  if (upgrade.shipTypes?.length) {
    const labels = upgrade.shipTypes.map((shipType) =>
      shipType === "combat" ? "interceptor" :
        shipType === "hauler" ? "freighter" :
          shipType === "explorer" ? "exploration" :
            shipType
    );
    return `${labels.join(" / ")} hull`;
  }
  if (upgrade.shipType) {
    const label = upgrade.shipType === "combat" ? "interceptor" :
      upgrade.shipType === "hauler" ? "freighter" :
        upgrade.shipType === "explorer" ? "exploration" :
          upgrade.shipType;
    return `${label} hull`;
  }
  return "";
}

function cancelAutopilot(reason) {
  if (!state.autopilot.active) {
    return;
  }

  state.autopilot.active = false;
  state.autopilot.stationId = null;
  state.autopilot.targetType = null;
  state.autopilot.targetId = null;
  state.autopilot.command = null;
  state.autopilot.orbitDistance = ORBIT_RANGE;
  if (reason) {
    addLog(reason);
  }
  markUiDirty();
}

function setAutopilotToStation(stationId) {
  const station = getStationById(stationId);
  if (!station) {
    return;
  }

  if (state.tradeRoute.active && state.tradeRoute.nextStationId && state.tradeRoute.nextStationId !== stationId) {
    clearTradeRoute();
  }

  if (state.dockedStationId === stationId) {
    addLog(`${station.name} already has docking control.`);
    return;
  }

  if (state.dockedStationId) {
    undock();
  }

  state.autopilot.active = true;
  state.autopilot.stationId = stationId;
  state.autopilot.targetType = "station";
  state.autopilot.targetId = stationId;
  state.autopilot.command = "dock";
  state.autopilot.orbitDistance = ORBIT_RANGE;
  state.orbitTargetId = null;
  state.orbitDistance = ORBIT_RANGE;
  state.isMiningActive = false;
  state.miningProgress = 0;
  addLog(`Autopilot engaged for ${station.name}.`);
  markUiDirty();
}

function setAutopilotToResource(nodeId, command = "travel", orbitDistance = ORBIT_RANGE) {
  const node = state.resourceNodes.find((entry) => entry.id === nodeId);
  if (!node) {
    return;
  }

  if (state.dockedStationId) {
    undock();
  }

  clearTradeRoute();
  state.activeResourceId = node.id;
  state.miningTargetId = command === "mine" ? node.id : null;
  state.autopilot.active = true;
  state.autopilot.stationId = null;
  state.autopilot.targetType = "resource";
  state.autopilot.targetId = node.id;
  state.autopilot.command = command;
  state.autopilot.orbitDistance = orbitDistance;
  state.orbitTargetId = null;
  state.orbitDistance = orbitDistance;
  state.isMiningActive = false;
  state.miningProgress = 0;
  addLog(`Autopilot routed to ${GOODS[node.goodId].name}${command === "mine" ? " for extraction." : command === "orbit" ? " for orbit insertion." : "."}`);
  markUiDirty();
}

function toggleAutopilot() {
  if (state.autopilot.active) {
    cancelAutopilot("Autopilot disengaged.");
    return;
  }

  if (state.tradeRoute.active && state.tradeRoute.nextStationId) {
    setAutopilotToStation(state.tradeRoute.nextStationId);
    return;
  }

  const nearest = getNearestStation();
  if (nearest?.station) {
    setAutopilotToStation(nearest.station.id);
  }
}

function getUpgradeInstallCount(upgradeId) {
  return state.player.upgrades.filter((id) => id === upgradeId).length;
}

function canInstallUpgrade(upgradeId) {
  const upgrade = UPGRADE_DEFS[upgradeId];
  if (!upgrade) {
    return false;
  }

  if ((upgrade.minFleetTier || 1) > getFleetTier()) {
    return false;
  }

  const limit = upgrade.installLimit || 1;
  return getUpgradeInstallCount(upgradeId) < limit;
}

function getUpgradeCost(upgradeId) {
  const upgrade = UPGRADE_DEFS[upgradeId];
  const count = getUpgradeInstallCount(upgradeId);
  const limit = upgrade.installLimit || 1;
  if (limit <= 1) {
    return upgrade.cost;
  }

  return Math.round(upgrade.cost * (1 + count * 0.35));
}

function applyStarterShip(shipId) {
  const player = state.player;
  player.upgrades = [];
  player.inventory = { ore: 0, refinedOre: 0, salvage: 0, data: 0, fuelCells: 0, gold: 0, refinedGold: 0, gas: 0, iridium: 0, refinedIridium: 0, voidGas: 0 };
  player.hull = 100;
  player.maxHull = 100;
  player.fuel = 90;
  player.fuelCapacity = 90;
  player.cargoCapacity = 10;
  player.scannerRange = 320;
  player.miningRange = MINING_RANGE;
  player.miningMaxSpeed = MINING_MAX_SPEED;
  player.miningYield = 1;
  player.enginePower = 24;
  player.weaponDamage = 24;
  player.fireCooldownDuration = PLAYER_FIRE_COOLDOWN;
  player.scoopRange = LOOT_SCOOP_RANGE;
  player.throttle = 0.25;
  player.zoom = 1.05;
  player.credits = 2500;
  player.weaponCooldown = 0;
  player.rescueCooldown = 0;
  state.contractors = [];
  state.surveyedNodeIds = new Set();
  state.currentSurveyNodeId = null;
  state.surveyProgress = 0;
  state.miningDuration = 2.8;

  if (shipId === "combat") {
    player.cargoCapacity = 7;
    player.enginePower = 29;
    player.weaponDamage = 34;
    player.fireCooldownDuration = 0.22;
    player.fuelCapacity = 80;
    player.fuel = 80;
  }

  if (shipId === "hauler") {
    player.cargoCapacity = 128;
    player.fuelCapacity = 125;
    player.fuel = 125;
    player.enginePower = 21;
    player.weaponDamage = 20;
  }

  if (shipId === "mining") {
    player.cargoCapacity = 68;
    player.fuelCapacity = 118;
    player.fuel = 118;
    player.scannerRange = 380;
    player.miningRange = 180;
    player.miningYield = 2;
    player.miningMaxSpeed = 9.2;
    state.miningDuration = 1.95;
  }

  if (shipId === "explorer") {
    player.cargoCapacity = 16;
    player.fuelCapacity = 112;
    player.fuel = 112;
    player.scannerRange = 560;
    player.miningRange = 110;
    player.miningYield = 1;
    player.miningMaxSpeed = 7.4;
    player.enginePower = 26;
    player.weaponDamage = 18;
    state.miningDuration = 2.6;
  }

  state.starterShipId = shipId;
  document.body.classList.remove("overlay-open");
  ui.shipSelectOverlay.hidden = true;
  addLog(`${shipId === "combat" ? "Interceptor Frame" : shipId === "hauler" ? "Freight Barge" : shipId === "explorer" ? "Survey Cutter" : "Prospector Rig"} commissioned.`);
  markUiDirty();
  void syncMultiplayer(true);
}

function togglePanel(panelName) {
  if (panelName === "market") {
    state.marketCollapsed = !state.marketCollapsed;
  }

  if (panelName === "upgrades") {
    state.upgradesCollapsed = !state.upgradesCollapsed;
  }

  markUiDirty();
  renderUI();
}

function setPdsMode(mode) {
  if (state.dockedStationId) {
    addLog("Undock before arming point defense.");
    return;
  }

  state.player.pdsMode = state.player.pdsMode === mode ? 0 : mode;
  addLog(
    state.player.pdsMode === 0
      ? "Point defense offline."
      : `Point defense mode ${state.player.pdsMode} engaged.`
  );
  markUiDirty();
}

function makePirate(id, x, y) {
  return {
    id,
    x,
    y,
    vx: 0,
    vy: 0,
    angle: randomRange(0, Math.PI * 2),
    hull: 50,
    radius: randomRange(22, 27),
    pulse: randomRange(0, Math.PI * 2),
    fireCooldown: randomRange(0.4, 1.4),
    strafeSeed: randomRange(-1, 1),
    aggro: false,
    anchorX: x,
    anchorY: y
  };
}

function makeNpcShip(id, fromStationId, toStationId, progress, laneOffset) {
  const fromStation = getStationById(fromStationId);
  const toStation = getStationById(toStationId);
  return {
    id,
    fromStationId,
    toStationId,
    progress,
    speed: randomRange(0.045, 0.095),
    laneOffset,
    cargoType: ["ore", "salvage", "fuelCells", "gold", "gas"][Math.floor(randomRange(0, 5))],
    x: fromStation ? fromStation.x : 0,
    y: fromStation ? fromStation.y : 0,
    angle: 0,
    pulse: randomRange(0, Math.PI * 2)
  };
}

function layoutStationsProcedurally(rand = Math.random, randRange = randomRange) {
  const homeStation = STATIONS.find((station) => station.id === "prospect");
  if (homeStation) {
    homeStation.x = 0;
    homeStation.y = 0;
  }

  const remoteStations = STATIONS.filter((station) => station.id !== "prospect");
  const placed = homeStation ? [{ x: homeStation.x, y: homeStation.y, radius: homeStation.radius }] : [];

  remoteStations.forEach((station, index) => {
    let attempts = 0;
    let placedOk = false;
    while (attempts < 60 && !placedOk) {
      const angle = randRange(0, Math.PI * 2);
      const ring = 1180 + index * 260 + randRange(-180, 220);
      const candidate = {
        x: Math.cos(angle) * ring,
        y: Math.sin(angle) * (ring * randRange(0.72, 0.94)),
        radius: station.radius
      };
      placedOk = placed.every((other) => distance(candidate, other) > other.radius + candidate.radius + 640);
      if (placedOk) {
        station.x = Math.round(candidate.x);
        station.y = Math.round(candidate.y);
        placed.push(candidate);
      }
      attempts += 1;
    }

    if (!placedOk) {
      station.x = Math.round(randRange(-2200, 2200));
      station.y = Math.round(randRange(-1700, 1700));
      placed.push({ x: station.x, y: station.y, radius: station.radius });
    }
  });
}

function completeSurvey(node) {
  if (!node || state.surveyedNodeIds.has(node.id)) {
    return;
  }

  const scanStrength = getScanStrength(node);
  state.surveyedNodeIds.add(node.id);
  state.currentSurveyNodeId = null;
  state.surveyProgress = 0;
  state.isScanning = false;
  state.scanStrength = 0;
  const nodeValue = GOODS[node.goodId].basePrice;
  const giantBonus = node.giant ? 42 : 0;
  const explorerBonus = state.starterShipId === "explorer" ? 24 : 0;
  const dataBonus = node.goodId === "data" ? 54 : 0;
  const coopMultiplier = getCoopBonusMultiplier();
  const payout = Math.round((26 + nodeValue * 0.42 + giantBonus + explorerBonus + dataBonus) * coopMultiplier * (0.8 + scanStrength * 0.55));
  state.player.credits += payout;
  addLog(`Scanner uplink sold ${getSurveyLabel(node)} telemetry for ${payout} cr at ${Math.round(scanStrength * 100)}% integrity${coopMultiplier > 1 ? " with network uplink bonus." : "."}`);
  markUiDirty();
}

function getSurveyLabel(node) {
  if (!node) {
    return "Unknown signature";
  }

  return node.goodId === "data" ? "Data anomaly" : GOODS[node.goodId].name;
}

function getSurveyDuration() {
  return Math.max(
    0.72,
    SURVEY_BASE_DURATION
    - (state.starterShipId === "explorer" ? 0.65 : 0)
    - (state.player.upgrades.includes("surveySuite") ? 0.4 : 0)
  );
}

function getScannableNode() {
  const surveyRange = state.player.scannerRange * SURVEY_SCAN_RANGE_FACTOR;
  return state.resourceNodes
    .filter((node) => !state.surveyedNodeIds.has(node.id) && distance(state.player, node) <= surveyRange)
    .sort((a, b) => {
      if (a.goodId === "data" && b.goodId !== "data") {
        return -1;
      }
      if (b.goodId === "data" && a.goodId !== "data") {
        return 1;
      }
      return distance(state.player, a) - distance(state.player, b);
    })[0] || null;
}

function getScanStrength(node) {
  if (!node) {
    return 0;
  }

  const scanRange = state.player.scannerRange * SURVEY_SCAN_RANGE_FACTOR;
  const proximityFactor = clamp(1 - distance(state.player, node) / Math.max(scanRange, 1), 0, 1);
  const explorerBonus = state.starterShipId === "explorer" ? 0.08 : 0;
  const suiteBonus = state.player.upgrades.includes("surveySuite") ? 0.05 : 0;
  const anomalyBonus = node.goodId === "data" ? 0.04 : 0;
  return clamp(SCAN_STRENGTH_MIN + proximityFactor * 0.3 + explorerBonus + suiteBonus + anomalyBonus, SCAN_STRENGTH_MIN, SCAN_STRENGTH_MAX);
}

function engageScanner() {
  if (state.dockedStationId) {
    addLog("Undock before using the scanner.");
    return;
  }

  const candidate = getScannableNode();
  if (!candidate) {
    addLog("No unsurveyed signal within scanner range.");
    state.isScanning = false;
    state.currentSurveyNodeId = null;
    state.surveyProgress = 0;
    state.scanStrength = 0;
    return;
  }

  state.currentSurveyNodeId = candidate.id;
  state.isScanning = true;
  state.scanStrength = getScanStrength(candidate);
  addLog(`Scanner focused on ${getSurveyLabel(candidate)}.`);
  markUiDirty();
}

function updateSurveying(dt) {
  if (!state.starterShipId || state.dockedStationId || state.rescue.active) {
    state.currentSurveyNodeId = null;
    state.surveyProgress = 0;
    state.isScanning = false;
    state.scanStrength = 0;
    return;
  }

  const candidate = getScannableNode();

  if (!candidate) {
    state.currentSurveyNodeId = null;
    state.surveyProgress = 0;
    state.isScanning = false;
    state.scanStrength = 0;
    return;
  }

  if (state.currentSurveyNodeId !== candidate.id) {
    state.currentSurveyNodeId = candidate.id;
    state.surveyProgress = 0;
  }

  state.scanStrength = getScanStrength(candidate);

  if (!keys.has("KeyF")) {
    state.isScanning = false;
    state.surveyProgress = 0;
    return;
  }

  const speed = Math.hypot(state.player.vx, state.player.vy);
  const duration = getSurveyDuration();
  const speedPenalty = speed > 11 ? 0.4 : 1;
  state.isScanning = true;
  state.surveyProgress += dt * speedPenalty * (0.88 + state.scanStrength * 0.42);

  if (state.surveyProgress >= duration) {
    completeSurvey(candidate);
  }
}

function spawnWorld(seed = state.worldSeed || "solo-sector") {
  state.worldSeed = seed;
  const rand = createSeededRandom(seed);
  const randRange = (min, max) => rand() * (max - min) + min;

  layoutStationsProcedurally(rand, randRange);
  state.stars = Array.from({ length: 260 }, () => ({
    x: randRange(-2400, 2400),
    y: randRange(-1800, 1800),
    size: randRange(1, 2.8),
    alpha: randRange(0.24, 0.92)
  }));

  const templates = Array.from({ length: 56 }, (_, index) => {
    const goods = ["ore", "salvage", "data", "fuelCells", "gold", "gas", "iridium", "voidGas"];
    const goodId = goods[index % goods.length];
    const isDenseField = rand() < 0.44;
    let anchor = { x: 0, y: 0 };
    let attempts = 0;
    do {
      anchor = {
        x: randRange(-2600, 2600),
        y: randRange(-2100, 2100)
      };
      attempts += 1;
    } while (
      attempts < 40 &&
      (isNearAnyStation(anchor, 760) || Math.hypot(anchor.x, anchor.y) < 640)
    );
    return {
      anchorX: anchor.x,
      anchorY: anchor.y,
      goodId,
      count: Math.floor(randRange(isDenseField ? 8 : 4, isDenseField ? 14 : 8)),
      spread: randRange(isDenseField ? 280 : 220, isDenseField ? 620 : 480),
      densityBoost: isDenseField ? randRange(1.35, 1.95) : randRange(1.0, 1.28)
    };
  });

  state.resourceNodes = templates.flatMap((template, templateIndex) => {
    return Array.from({ length: template.count }, (_, nodeIndex) => {
      const isGiantRock = ["ore", "gold", "iridium"].includes(template.goodId) && rand() < 0.24;
      const maxQuantity = Math.floor(randRange(10, 18) * template.densityBoost);
      return {
        id: `field-${template.goodId}-${templateIndex}-${nodeIndex}`,
        x: template.anchorX + randRange(-template.spread, template.spread),
        y: template.anchorY + randRange(-template.spread, template.spread),
        goodId: template.goodId,
        quantity: isGiantRock
          ? Math.max(18, Math.floor(maxQuantity * randRange(1.5, 2.3)))
          : Math.max(4, Math.floor(maxQuantity * randRange(0.58, 1))),
        maxQuantity: isGiantRock ? Math.max(22, Math.floor(maxQuantity * randRange(1.8, 2.5))) : maxQuantity,
        radius: isGiantRock ? randRange(36, 58) : randRange(18, 28),
        giant: isGiantRock,
        pulse: randRange(0, Math.PI * 2)
      };
    });
  });

  const pirateBands = [];
  if (rand() < 0.35) {
    let anchor = { x: 0, y: 0 };
    do {
      anchor = {
        x: randRange(-2100, 2100),
        y: randRange(-1600, 1600)
      };
    } while (isNearAnyStation(anchor, STATION_SAFE_RADIUS + 260));

    pirateBands.push({
      anchorX: anchor.x,
      anchorY: anchor.y,
      count: 1,
      spread: randRange(140, 220)
    });
  }

  state.pirates = pirateBands.flatMap((band, bandIndex) =>
    Array.from({ length: band.count }, (_, pirateIndex) =>
      makePirate(
        `pirate-${bandIndex}-${pirateIndex}`,
        band.anchorX + randRange(-band.spread, band.spread),
        band.anchorY + randRange(-band.spread, band.spread)
      )
    )
  );

  const guardedNodes = state.resourceNodes.filter(
    (node) => ["gold", "iridium", "data"].includes(node.goodId) && !isNearAnyStation(node, STATION_SAFE_RADIUS + 120)
  );
  guardedNodes.forEach((node, index) => {
    const shouldGuard = rand() < PIRATE_RESOURCE_GUARD_CHANCE;
    if (!shouldGuard) {
      return;
    }

    state.pirates.push(
      makePirate(
        `resource-guard-${index}-0`,
        node.x + randRange(-110, 110),
        node.y + randRange(-110, 110)
      )
    );
  });

  state.projectiles = [];
  state.lootDrops = [];
  state.surveyedNodeIds = new Set();
  state.currentSurveyNodeId = null;
  state.surveyProgress = 0;
  const lanePairs = [
    ["prospect", "cinder"],
    ["prospect", "meridian"],
    ["prospect", "vault"],
    ["prospect", "harrow"],
    ["cinder", "meridian"],
    ["cinder", "vault"],
    ["meridian", "harrow"],
    ["vault", "harrow"]
  ];
  state.npcShips = lanePairs.flatMap(([fromStationId, toStationId], laneIndex) =>
    Array.from({ length: laneIndex < 2 ? 3 : 2 }, (_, shipIndex) =>
      makeNpcShip(
        `npc-${laneIndex}-${shipIndex}`,
        fromStationId,
        toStationId,
        rand(),
        randRange(-34, 34)
      )
    )
  );
}

function resizeCanvas() {
  const bounds = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(bounds.width * ratio);
  canvas.height = Math.floor(bounds.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function canDock(station) {
  return distance(state.player, station) < station.radius + 36 && Math.hypot(state.player.vx, state.player.vy) < 3.2;
}

function dockAt(station) {
  state.dockedStationId = station.id;
  state.stationTerminalOpen = false;
  state.player.x = station.x;
  state.player.y = station.y;
  state.player.vx = 0;
  state.player.vy = 0;
  addLog(`Docked at ${station.name}.`);
  runTradeRouteDocking(station);
  markUiDirty();
}

function undock() {
  const station = getDockedStation();
  if (!station) {
    return;
  }

  state.dockedStationId = null;
  state.stationTerminalOpen = false;
  state.player.x = station.x + station.radius + 40;
  state.player.y = station.y;
  state.player.vx = 0;
  state.player.vy = 0;
  state.rescue.active = false;
  state.autopilot.active = false;
  state.autopilot.stationId = null;
  addLog(`Departed ${station.name}.`);
  markUiDirty();
}

function toggleDocking() {
  const now = performance.now();
  if (now - state.lastDockToggleAt < 250) {
    return;
  }

  state.lastDockToggleAt = now;

  if (state.dockedStationId) {
    undock();
    return;
  }

  const { station } = getNearestStation();
  if (canDock(station)) {
    dockAt(station);
  } else {
    addLog("Unable to dock. Reduce speed and move closer to the station.");
  }
}

function openStationTerminal() {
  if (!state.dockedStationId) {
    addLog("Dock at a station to access the terminal.");
    return;
  }

  state.stationTerminalOpen = true;
  markUiDirty();
}

function closeStationTerminal() {
  if (!state.stationTerminalOpen) {
    return;
  }

  state.stationTerminalOpen = false;
  markUiDirty();
}

function toggleStationTerminal() {
  if (!state.dockedStationId) {
    addLog("Dock at a station to access the terminal.");
    return;
  }

  state.stationTerminalOpen = !state.stationTerminalOpen;
  markUiDirty();
}

function collectResource() {
  if (state.dockedStationId) {
    addLog("Undock before collecting field resources.");
    return;
  }

  const targetId = state.miningTargetId || state.activeResourceId;
  const node = state.resourceNodes.find((entry) => entry.id === targetId);
  if (!node) {
    addLog("No resource signal within collection range.");
    state.isMiningActive = false;
    state.miningTargetId = null;
    return;
  }

  if (getCargoSpaceLeft() <= 0) {
    addLog("Cargo bay full.");
    return;
  }

  const speed = Math.hypot(state.player.vx, state.player.vy);
  const range = distance(state.player, node);
  if (speed > state.player.miningMaxSpeed || range > state.player.miningRange) {
    addLog("Hold position near the node before mining.");
    return;
  }

  const coopMultiplier = getCoopBonusMultiplier();
  const minedUnits = Math.min(state.player.miningYield, node.quantity, getCargoSpaceLeft());
  state.player.inventory[node.goodId] += minedUnits;
  node.quantity -= minedUnits;
  state.player.hull = clamp(state.player.hull - 0.2 * minedUnits, 0, state.player.maxHull);
  if (coopMultiplier > 1) {
    const teamworkCredits = Math.round(GOODS[node.goodId].basePrice * 0.1 * (coopMultiplier - 1) * minedUnits * 6);
    state.player.credits += teamworkCredits;
    addLog(`Network uplink earned ${teamworkCredits} cr while extracting ${GOODS[node.goodId].name}.`);
  }
  state.miningProgress = 0;
  state.isMiningActive = false;
  state.miningTargetId = null;
  addLog(`Recovered ${minedUnits} unit${minedUnits > 1 ? "s" : ""} of ${GOODS[node.goodId].name}.`);
  queueNodeSync(node.id, node.quantity);

  if (node.quantity <= 0) {
    state.resourceNodes = state.resourceNodes.filter((entry) => entry.id !== node.id);
    if (state.activeResourceId === node.id) {
      state.activeResourceId = null;
    }
  }

  markUiDirty();
}

function startMining() {
  if (state.dockedStationId) {
    addLog("Undock before mining.");
    return;
  }

  const node = state.resourceNodes.find((entry) => entry.id === state.activeResourceId);
  if (!node) {
    addLog("No resource lock available.");
    return;
  }

  if (!hasMiningAccessForGood(node.goodId)) {
    addLog(`${GOODS[node.goodId].name} requires ${UPGRADE_DEFS[getRequiredUpgradeForGood(node.goodId)].name}.`);
    return;
  }

  if (getCargoSpaceLeft() <= 0) {
    addLog("Cargo bay full.");
    return;
  }

  const speed = Math.hypot(state.player.vx, state.player.vy);
  const range = distance(state.player, node);
  if (speed > state.player.miningMaxSpeed || range > state.player.miningRange) {
    addLog("Move closer and stabilize before mining.");
    return;
  }

  state.isMiningActive = true;
  state.miningTargetId = node.id;
  state.miningProgress = 0;
  addLog(`Mining laser locked on ${GOODS[node.goodId].name}.`);
}

function stopScanning() {
  if (!state.isScanning && state.surveyProgress <= 0) {
    return;
  }

  state.isScanning = false;
  state.surveyProgress = 0;
  markUiDirty();
}

function toggleOrbit() {
  if (state.dockedStationId) {
    addLog("Undock before using orbit assist.");
    return;
  }

  if (state.orbitTargetId) {
    state.orbitTargetId = null;
    addLog("Orbit assist disengaged.");
    return;
  }

  const node = state.resourceNodes.find((entry) => entry.id === (state.miningTargetId || state.activeResourceId));
  if (!node) {
    addLog("No nearby target for orbit assist.");
    return;
  }

  if (distance(state.player, node) > state.player.miningRange * 1.35) {
    addLog("Move closer before engaging orbit assist.");
    return;
  }

  state.orbitTargetId = node.id;
  state.orbitDistance = ORBIT_RANGE;
  state.orbitAngle = Math.atan2(state.player.y - node.y, state.player.x - node.x);
  addLog(`Orbit assist engaged around ${GOODS[node.goodId].name}.`);
}

function requestRescue() {
  if (state.dockedStationId) {
    addLog("Tow service unavailable while docked.");
    return;
  }

  if (state.rescue.active) {
    addLog("Tow drone already inbound.");
    return;
  }

  if (state.player.fuel > 0 && state.player.hull > 0) {
    addLog("Rescue tow is only for stranded or disabled ships.");
    return;
  }

  const nearest = getNearestStation();
  state.rescue.active = true;
  state.rescue.stationId = nearest.station.id;
  state.rescue.cost = Math.round(RESCUE_BASE_COST + nearest.distance * 0.06);
  state.player.vx = 0;
  state.player.vy = 0;
  state.orbitTargetId = null;
  state.orbitDistance = ORBIT_RANGE;
  state.isMiningActive = false;
  state.miningProgress = 0;
  addLog(`Tow drone dispatched from ${nearest.station.name}. Recovery fee ${state.rescue.cost} cr.`);
  markUiDirty();
}

function buyFuel() {
  const station = getDockedStation();
  if (!station) {
    return;
  }

  const missingFuel = state.player.fuelCapacity - state.player.fuel;
  if (missingFuel <= 0) {
    addLog("Fuel tanks are already full.");
    return;
  }

  const affordable = Math.floor(state.player.credits / station.fuelPrice);
  const units = Math.min(missingFuel, affordable, 20);

  if (units <= 0) {
    addLog("Insufficient credits for fuel.");
    return;
  }

  state.player.fuel += units;
  state.player.credits -= units * station.fuelPrice;
  addLog(`Refueled ${units} units at ${station.name}.`);
  markUiDirty();
}

function repairHull() {
  const station = getDockedStation();
  if (!station) {
    return;
  }

  const damage = Math.ceil(state.player.maxHull - state.player.hull);
  if (damage <= 0) {
    addLog("Hull already at peak condition.");
    return;
  }

  const affordable = Math.floor(state.player.credits / station.repairPrice);
  const repaired = Math.min(damage, affordable, 25);

  if (repaired <= 0) {
    addLog("Insufficient credits for repair work.");
    return;
  }

  state.player.hull += repaired;
  state.player.credits -= repaired * station.repairPrice;
  addLog(`Repaired ${repaired}% hull integrity.`);
  markUiDirty();
}

function createLootDrop(x, y) {
  const rolls = [
    { type: "credits", amount: Math.round(randomRange(420, 860)) },
    Math.random() > 0.45
      ? { type: "fuel", amount: Math.round(randomRange(18, 42)) }
      : {
        type: "good",
        goodId: ["salvage", "gold", "gas", "iridium"][Math.floor(randomRange(0, 4))],
        amount: Math.random() > 0.45 ? 2 : 1
      }
  ];

  return rolls.map((roll, index) => ({
    id: `loot-${Date.now()}-${Math.floor(Math.random() * 10000)}-${index}`,
    x: x + randomRange(-16, 16),
    y: y + randomRange(-16, 16),
    vx: randomRange(-12, 12),
    vy: randomRange(-12, 12),
    radius: 9,
    pulse: randomRange(0, Math.PI * 2),
    ...roll
  }));
}

function destroyPirate(pirate) {
  state.pirates = state.pirates.filter((entry) => entry.id !== pirate.id);
  state.lootDrops.push(...createLootDrop(pirate.x, pirate.y));
  const bounty = Math.round(randomRange(320, 780));
  state.player.credits += bounty;
  addLog(`Pirate hull breached. ${bounty} cr bounty transferred and debris ready for scoop.`);
  markUiDirty();
}

function damagePlayer(amount, sourceLabel) {
  if (state.rescue.active) {
    return;
  }

  state.player.hull = clamp(state.player.hull - amount, 0, state.player.maxHull);
  if (state.player.hull <= 0) {
    addLog(`${sourceLabel} disabled the ship. Emergency tow required.`);
    requestRescue();
    return;
  }

  addLog(`${sourceLabel} hit the hull for ${amount.toFixed(0)}%.`);
}

function fireDefenseShot(target, role) {
  if (!target || state.player.weaponCooldown > 0) {
    return false;
  }

  const dx = target.x - state.player.x;
  const dy = target.y - state.player.y;
  const angle = Math.atan2(dy, dx);
  state.player.weaponCooldown = state.player.fireCooldownDuration;
  state.projectiles.push({
    id: `shot-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    owner: "player",
    role,
    x: state.player.x + Math.cos(angle) * 40,
    y: state.player.y + Math.sin(angle) * 40,
    vx: Math.cos(angle) * PLAYER_SHOT_SPEED + state.player.vx,
    vy: Math.sin(angle) * PLAYER_SHOT_SPEED + state.player.vy,
    radius: 4,
    life: 1.05,
    damage: role === "intercept" ? state.player.weaponDamage * 0.75 : state.player.weaponDamage,
    color: role === "intercept" ? "#83e6a3" : "#7bd8ff"
  });
  return true;
}

function updatePds() {
  if (!state.player.pdsMode || state.dockedStationId || state.rescue.active || state.player.weaponCooldown > 0) {
    return;
  }

  const incomingShots = state.projectiles
    .filter((shot) => shot.owner === "pirate" && distance(shot, state.player) <= PDS_RANGE)
    .sort((a, b) => distance(a, state.player) - distance(b, state.player));

  const nearbyPirates = state.pirates
    .filter((pirate) => distance(pirate, state.player) <= PDS_RANGE)
    .sort((a, b) => {
      const aThreatScore = distance(a, state.player) - (a.aggro ? 180 : 0);
      const bThreatScore = distance(b, state.player) - (b.aggro ? 180 : 0);
      return aThreatScore - bThreatScore;
    });

  if (state.player.pdsMode === 1 && incomingShots[0]) {
    fireDefenseShot(incomingShots[0], "intercept");
    return;
  }

  if (state.player.pdsMode === 1 && nearbyPirates[0]) {
    fireDefenseShot(nearbyPirates[0], "attack");
    return;
  }

  if (state.player.pdsMode === 2 && nearbyPirates[0]) {
    fireDefenseShot(nearbyPirates[0], "attack");
    return;
  }

  if (state.player.pdsMode === 3) {
    if (incomingShots[0]) {
      fireDefenseShot(incomingShots[0], "intercept");
      return;
    }
    if (nearbyPirates[0]) {
      fireDefenseShot(nearbyPirates[0], "attack");
    }
  }
}

function collectLootDrop(drop) {
  if (drop.type === "credits") {
    state.player.credits += drop.amount;
    addLog(`Scooped ${drop.amount} cr in pirate scrip.`);
  }

  if (drop.type === "fuel") {
    const gained = Math.min(drop.amount, state.player.fuelCapacity - state.player.fuel);
    state.player.fuel += gained;
    addLog(`Recovered ${gained} fuel units.`);
  }

  if (drop.type === "good") {
    if (getCargoSpaceLeft() < drop.amount) {
      addLog("Not enough cargo space to scoop that crate.");
      return;
    }

    state.player.inventory[drop.goodId] += drop.amount;
    addLog(`Scooped ${drop.amount} ${GOODS[drop.goodId].name}.`);
  }

  state.lootDrops = state.lootDrops.filter((entry) => entry.id !== drop.id);
  markUiDirty();
}

function trade(goodId, direction) {
  const station = getDockedStation();
  if (!station) {
    return;
  }

  const price = marketPrice(station, goodId);

  if (direction === "buy") {
    if (cargoUsed() >= state.player.cargoCapacity) {
      addLog("Cargo bay full.");
      return;
    }

    if (state.player.credits < price) {
      addLog("Insufficient credits.");
      return;
    }

    state.player.credits -= price;
    state.player.inventory[goodId] += 1;
    addLog(`Purchased 1 ${GOODS[goodId].name} for ${price} cr.`);
  }

  if (direction === "sell") {
    if (state.player.inventory[goodId] <= 0) {
      addLog(`No ${GOODS[goodId].name} in cargo.`);
      return;
    }

    state.player.inventory[goodId] -= 1;
    state.player.credits += price;
    addLog(`Sold 1 ${GOODS[goodId].name} for ${price} cr.`);
  }

  markUiDirty();
}

function buyMax(goodId) {
  const station = getDockedStation();
  if (!station) {
    return;
  }

  const price = marketPrice(station, goodId);
  const maxByCredits = Math.floor(state.player.credits / price);
  const maxBySpace = getCargoSpaceLeft();
  const units = Math.min(maxByCredits, maxBySpace);

  if (units <= 0) {
    addLog("Unable to buy more cargo.");
    return;
  }

  state.player.credits -= units * price;
  state.player.inventory[goodId] += units;
  addLog(`Purchased ${units} ${GOODS[goodId].name} for ${units * price} cr.`);
  markUiDirty();
}

function sellAllCargo() {
  const station = getDockedStation();
  if (!station) {
    return;
  }

  let totalRevenue = 0;
  Object.keys(state.player.inventory).forEach((goodId) => {
    const units = state.player.inventory[goodId];
    if (!units) {
      return;
    }

    const revenue = units * marketPrice(station, goodId);
    totalRevenue += revenue;
    state.player.inventory[goodId] = 0;
  });

  if (!totalRevenue) {
    addLog("Cargo hold is empty.");
    return;
  }

  state.player.credits += totalRevenue;
  addLog(`Sold all cargo for ${totalRevenue} cr.`);
  markUiDirty();
}

function refineMaterial(recipeId, refineAll = false) {
  const station = getDockedStation();
  if (!station) {
    return;
  }

  const recipe = REFINERY_RECIPES.find((entry) => entry.id === recipeId);
  if (!recipe) {
    return;
  }

  const availableInputs = state.player.inventory[recipe.inputGoodId] || 0;
  const maxByInput = Math.floor(availableInputs / recipe.inputUnits);
  const maxByCredits = Math.floor(state.player.credits / recipe.fee);
  const batches = refineAll ? Math.min(maxByInput, maxByCredits) : Math.min(maxByInput, maxByCredits, 1);

  if (availableInputs < recipe.inputUnits) {
    addLog(`Not enough ${GOODS[recipe.inputGoodId].name} to refine.`);
    return;
  }

  if (state.player.credits < recipe.fee) {
    addLog("Insufficient credits for refinery processing.");
    return;
  }

  if (batches <= 0) {
    addLog("Refinery job could not be scheduled.");
    return;
  }

  state.player.inventory[recipe.inputGoodId] -= recipe.inputUnits * batches;
  state.player.inventory[recipe.outputGoodId] += recipe.outputUnits * batches;
  state.player.credits -= recipe.fee * batches;
  addLog(`Refined ${recipe.inputUnits * batches} ${GOODS[recipe.inputGoodId].name} into ${recipe.outputUnits * batches} ${GOODS[recipe.outputGoodId].name} for ${recipe.fee * batches} cr.`);
  markUiDirty();
}

function buyUpgrade(upgradeId) {
  const station = getDockedStation();
  if (!station) {
    return;
  }

  if (!station.upgrades.includes(upgradeId)) {
    addLog("This station does not stock that upgrade.");
    return;
  }

  const upgrade = UPGRADE_DEFS[upgradeId];
  if ((upgrade.minFleetTier || 1) > getFleetTier()) {
    addLog(`Fleet Tier ${upgrade.minFleetTier} required for that module.`);
    return;
  }

  if (!getUpgradeShipCompatibility(upgrade)) {
    addLog(`${upgrade.name} requires a ${getUpgradeShipRequirementText(upgrade)}.`);
    return;
  }

  if (!canInstallUpgrade(upgradeId)) {
    addLog("Module bay at maximum capacity for that upgrade.");
    return;
  }

  const installCost = getUpgradeCost(upgradeId);
  if (state.player.credits < installCost) {
    addLog("Insufficient credits for shipyard install.");
    return;
  }

  state.player.credits -= installCost;
  state.player.upgrades.push(upgradeId);
  upgrade.apply(state.player);
  addLog(`Installed ${upgrade.name}${upgrade.installLimit ? ` Mk ${getUpgradeInstallCount(upgradeId)}` : ""}.`);
  markUiDirty();
}

function updatePhysics(dt) {
  if (state.player.weaponCooldown > 0) {
    state.player.weaponCooldown = Math.max(0, state.player.weaponCooldown - dt);
  }

  if (state.player.rescueCooldown > 0) {
    state.player.rescueCooldown = Math.max(0, state.player.rescueCooldown - dt);
  }

  if (state.dockedStationId) {
    return;
  }

  if (state.rescue.active) {
    const station = getStationById(state.rescue.stationId);
    if (!station) {
      state.rescue.active = false;
      return;
    }

    const dx = station.x - state.player.x;
    const dy = station.y - state.player.y;
    const distanceToStation = Math.hypot(dx, dy);
    const directionX = dx / Math.max(distanceToStation, 1);
    const directionY = dy / Math.max(distanceToStation, 1);

    state.player.vx = directionX * RESCUE_TOW_SPEED;
    state.player.vy = directionY * RESCUE_TOW_SPEED;
    state.player.x += state.player.vx * dt;
    state.player.y += state.player.vy * dt;
    state.player.angle = Math.atan2(dy, dx);

    if (distanceToStation <= station.radius + 24) {
      state.rescue.active = false;
      state.player.credits = Math.max(0, state.player.credits - state.rescue.cost);
      state.player.fuel = Math.max(state.player.fuel, Math.min(RESCUE_FUEL_GRANT, state.player.fuelCapacity));
      state.player.hull = Math.max(state.player.hull, Math.min(34, state.player.maxHull));
      dockAt(station);
      addLog(`Tow complete. ${state.rescue.cost} cr billed to transit rescue.`);
    }

    return;
  }

  const player = state.player;
  const turnRate = state.player.upgrades.includes("afterburner") ? 2.55 : 2.2;
  const thrust = player.enginePower * player.throttle;
  const brakePower = 15;
  const damping = keys.has("Space")
    ? (state.player.upgrades.includes("afterburner") ? 0.978 : 0.985)
    : (state.player.upgrades.includes("afterburner") ? 0.992 : 0.996);
  const orbitTarget = state.resourceNodes.find((node) => node.id === state.orbitTargetId);

  if (orbitTarget) {
    const rx = player.x - orbitTarget.x;
    const ry = player.y - orbitTarget.y;
    const currentRadius = Math.max(Math.hypot(rx, ry), 1);
    const desiredRadius = Math.max(state.orbitDistance || ORBIT_RANGE, orbitTarget.radius + 44);
    const nx = rx / currentRadius;
    const ny = ry / currentRadius;
    const orbitDirection = ORBIT_SPEED < 0 ? -1 : 1;
    const tx = -ny * orbitDirection;
    const ty = nx * orbitDirection;
    const radialError = currentRadius - desiredRadius;
    const orbitVelocity = 0.92 + clamp(Math.abs(radialError) * 0.01, 0, 0.24);
    const radialCorrection = 0.036;
    const response = 0.11;
    const desiredVx = tx * orbitVelocity - nx * radialError * radialCorrection;
    const desiredVy = ty * orbitVelocity - ny * radialError * radialCorrection;

    player.vx += (desiredVx - player.vx) * response;
    player.vy += (desiredVy - player.vy) * response;
    player.x += player.vx;
    player.y += player.vy;
    if (Math.hypot(player.vx, player.vy) > 0.08) {
      player.angle = Math.atan2(player.vy, player.vx);
    }

    if (!state.miningTargetId && state.activeResourceId === orbitTarget.id) {
      state.miningTargetId = orbitTarget.id;
    }

    return;
  }

  const autopilotStation = state.autopilot.active && state.autopilot.targetType === "station"
    ? getStationById(state.autopilot.targetId)
    : null;
  if (autopilotStation) {
    const dx = autopilotStation.x - player.x;
    const dy = autopilotStation.y - player.y;
    const range = Math.hypot(dx, dy);
    const speed = Math.hypot(player.vx, player.vy);
    const desiredAngle = Math.atan2(dy, dx);
    const angleDiff = normalizeAngle(desiredAngle - player.angle);
    const turnStep = Math.min(Math.abs(angleDiff), turnRate * dt);

    if (Math.abs(angleDiff) > 0.03) {
      player.angle += Math.sign(angleDiff) * turnStep;
    }

    if (canDock(autopilotStation)) {
      dockAt(autopilotStation);
      cancelAutopilot(`Autopilot completed docking at ${autopilotStation.name}.`);
      return;
    }

    const desiredThrottle = range > 700 ? 0.78 : range > 280 ? 0.46 : 0.16;
    player.throttle += (desiredThrottle - player.throttle) * 0.05;

    const facingThreshold = range > 280 ? 0.4 : 0.22;
    if (Math.abs(angleDiff) < facingThreshold && player.fuel > 0 && range > autopilotStation.radius + 28) {
      player.vx += Math.cos(player.angle) * player.enginePower * player.throttle * dt;
      player.vy += Math.sin(player.angle) * player.enginePower * player.throttle * dt;
      player.fuel = Math.max(0, player.fuel - dt * 2.6);
    }

    if (range < 240 || speed > 12) {
      player.vx *= 0.976;
      player.vy *= 0.976;
      player.vx -= Math.cos(player.angle) * brakePower * dt * 0.28;
      player.vy -= Math.sin(player.angle) * brakePower * dt * 0.28;
    }

    player.vx *= 0.992;
    player.vy *= 0.992;
    player.x += player.vx;
    player.y += player.vy;
    return;
  }

  const autopilotResource = state.autopilot.active && state.autopilot.targetType === "resource"
    ? state.resourceNodes.find((node) => node.id === state.autopilot.targetId)
    : null;
  if (state.autopilot.active && state.autopilot.targetType === "resource" && !autopilotResource) {
    cancelAutopilot("Resource target lost. Autopilot disengaged.");
    return;
  }
  if (autopilotResource) {
    const dx = autopilotResource.x - player.x;
    const dy = autopilotResource.y - player.y;
    const range = Math.hypot(dx, dy);
    const speed = Math.hypot(player.vx, player.vy);
    const desiredAngle = Math.atan2(dy, dx);
    const angleDiff = normalizeAngle(desiredAngle - player.angle);
    const turnStep = Math.min(Math.abs(angleDiff), turnRate * dt);
    const targetOrbitDistance = Math.max(state.autopilot.orbitDistance || ORBIT_RANGE, autopilotResource.radius + 38);

    if (Math.abs(angleDiff) > 0.03) {
      player.angle += Math.sign(angleDiff) * turnStep;
    }

    player.throttle += (0.48 - player.throttle) * 0.05;

    if (range > targetOrbitDistance + 20 && Math.abs(angleDiff) < 0.42 && player.fuel > 0) {
      player.vx += Math.cos(player.angle) * player.enginePower * Math.max(player.throttle, 0.42) * dt;
      player.vy += Math.sin(player.angle) * player.enginePower * Math.max(player.throttle, 0.42) * dt;
      player.fuel = Math.max(0, player.fuel - dt * 2.4);
    }

    if (range < targetOrbitDistance + 84 || speed > 11) {
      player.vx *= 0.978;
      player.vy *= 0.978;
    }

    player.vx *= 0.993;
    player.vy *= 0.993;
    player.x += player.vx;
    player.y += player.vy;

    if (range <= targetOrbitDistance + 18 && speed <= Math.max(4.2, player.miningMaxSpeed * 0.9)) {
      state.activeResourceId = autopilotResource.id;
      if (state.autopilot.command === "orbit" || state.autopilot.command === "mine") {
        state.orbitTargetId = autopilotResource.id;
        state.orbitDistance = state.autopilot.orbitDistance || ORBIT_RANGE;
        state.orbitAngle = Math.atan2(player.y - autopilotResource.y, player.x - autopilotResource.x);
      }
      if (state.autopilot.command === "mine") {
        state.miningTargetId = autopilotResource.id;
        startMining();
      }
      cancelAutopilot(`Autopilot reached ${GOODS[autopilotResource.goodId].name}.`);
    }

    return;
  }

  if (keys.has("KeyA")) {
    player.angle -= turnRate * dt;
  }

  if (keys.has("KeyD")) {
    player.angle += turnRate * dt;
  }

  if (keys.has("KeyW") && player.fuel > 0) {
    player.vx += Math.cos(player.angle) * thrust * dt;
    player.vy += Math.sin(player.angle) * thrust * dt;
    player.fuel = Math.max(0, player.fuel - dt * 3.2);
  }

  if (keys.has("KeyS") && player.fuel > 0) {
    player.vx -= Math.cos(player.angle) * brakePower * dt;
    player.vy -= Math.sin(player.angle) * brakePower * dt;
    player.fuel = Math.max(0, player.fuel - dt * 1.5);
  }

  player.vx *= damping;
  player.vy *= damping;
  player.x += player.vx;
  player.y += player.vy;
}

function updateResourceLock(dt) {
  state.resourceNodes.forEach((node) => {
    node.pulse += dt * 2.1;
  });

  const visibleNodes = state.resourceNodes.filter((node) => distance(state.player, node) <= state.player.scannerRange);
  const nearest = visibleNodes
    .map((node) => ({ node, dist: distance(state.player, node) }))
    .sort((a, b) => a.dist - b.dist)[0];

  state.activeResourceId = nearest ? nearest.node.id : null;
}

function updateMining(dt) {
  const autoExtractorInstalled = state.player.upgrades.includes("autoExtractor");
  const currentTargetId = state.miningTargetId || state.activeResourceId;
  let node = state.resourceNodes.find((entry) => entry.id === currentTargetId);
  if (state.dockedStationId) {
    state.miningProgress = 0;
    state.isMiningActive = false;
    state.miningTargetId = null;
    state.orbitTargetId = null;
    syncMiningLoop();
    return;
  }

  const speed = Math.hypot(state.player.vx, state.player.vy);
  const nearestMineable = state.resourceNodes
    .map((entry) => ({ entry, dist: distance(state.player, entry) }))
    .filter(({ dist }) => dist <= state.player.miningRange)
    .sort((a, b) => a.dist - b.dist)[0];

  if (autoExtractorInstalled && nearestMineable) {
    const accessibleNode = state.resourceNodes
      .map((entry) => ({ entry, dist: distance(state.player, entry) }))
      .filter(({ entry, dist }) => dist <= state.player.miningRange && hasMiningAccessForGood(entry.goodId))
      .sort((a, b) => a.dist - b.dist)[0];
    if (accessibleNode) {
      node = accessibleNode.entry;
      state.activeResourceId = node.id;
    }
  }

  if (!node) {
    state.miningProgress = 0;
    state.isMiningActive = false;
    state.miningTargetId = null;
    syncMiningLoop();
    return;
  }

  const nearEnough = distance(state.player, node) <= state.player.miningRange;
  const stableEnough = speed <= state.player.miningMaxSpeed;
  const cargoSpaceLeft = getCargoSpaceLeft();

  if (!state.isMiningActive && autoExtractorInstalled && nearEnough && stableEnough && cargoSpaceLeft > 0) {
    state.isMiningActive = true;
    state.miningTargetId = node.id;
    state.miningProgress = 0;
  }

  if (state.isMiningActive && nearEnough && stableEnough && cargoSpaceLeft > 0) {
    state.miningProgress += dt;
    syncMiningLoop();
    if (state.miningProgress >= state.miningDuration) {
      collectResource();
    }
    return;
  }

  if (state.isMiningActive && (!nearEnough || !stableEnough || cargoSpaceLeft <= 0)) {
    addLog("Mining laser lost lock.");
  }

  state.miningProgress = 0;
  state.isMiningActive = false;
  state.miningTargetId = null;
  syncMiningLoop();
}

function updateNpcShips(dt) {
  state.npcShips.forEach((ship) => {
    const fromStation = getStationById(ship.fromStationId);
    const toStation = getStationById(ship.toStationId);
    if (!fromStation || !toStation) {
      return;
    }

    ship.progress += ship.speed * dt;
    if (ship.progress >= 1) {
      ship.progress = 0;
      ship.fromStationId = toStation.id;
      ship.toStationId = fromStation.id;
      ship.cargoType = ["ore", "salvage", "fuelCells", "gold", "gas"][Math.floor(randomRange(0, 5))];
    }

    const currentFrom = getStationById(ship.fromStationId);
    const currentTo = getStationById(ship.toStationId);
    const dx = currentTo.x - currentFrom.x;
    const dy = currentTo.y - currentFrom.y;
    const laneLength = Math.hypot(dx, dy) || 1;
    const nx = -dy / laneLength;
    const ny = dx / laneLength;

    ship.x = currentFrom.x + dx * ship.progress + nx * ship.laneOffset;
    ship.y = currentFrom.y + dy * ship.progress + ny * ship.laneOffset;
    ship.angle = Math.atan2(dy, dx);
    ship.pulse += dt * 1.7;
  });
}

function updatePirates(dt) {
  if (state.dockedStationId) {
    return;
  }

  state.pirates.forEach((pirate) => {
    pirate.pulse += dt * 2.2;
    pirate.fireCooldown = Math.max(0, pirate.fireCooldown - dt);

    const dx = state.player.x - pirate.x;
    const dy = state.player.y - pirate.y;
    const range = Math.hypot(dx, dy);
    const nearStation = STATIONS.some((station) => distance(pirate, station) < station.radius + 170);
    pirate.aggro = pirate.aggro || range < 520;

    if (nearStation && range > 240) {
      pirate.aggro = false;
    }

    if (!pirate.aggro) {
      const anchorDx = pirate.anchorX - pirate.x;
      const anchorDy = pirate.anchorY - pirate.y;
      pirate.angle += dt * 0.4 * pirate.strafeSeed;
      pirate.vx += (anchorDx * 0.08 - pirate.vx) * dt * 0.9;
      pirate.vy += (anchorDy * 0.08 - pirate.vy) * dt * 0.9;
      pirate.vx *= 0.984;
      pirate.vy *= 0.984;
      pirate.x += pirate.vx * dt;
      pirate.y += pirate.vy * dt;
      return;
    }

    const desiredAngle = Math.atan2(dy, dx);
    pirate.angle = desiredAngle;
    const lateral = desiredAngle + Math.PI / 2;
    const chaseSpeed = range > 240 ? 78 : 46;
    pirate.vx += (Math.cos(desiredAngle) * chaseSpeed + Math.cos(lateral) * pirate.strafeSeed * 18 - pirate.vx) * dt * 1.4;
    pirate.vy += (Math.sin(desiredAngle) * chaseSpeed + Math.sin(lateral) * pirate.strafeSeed * 18 - pirate.vy) * dt * 1.4;
    pirate.x += pirate.vx * dt;
    pirate.y += pirate.vy * dt;

    if (range < 410 && pirate.fireCooldown <= 0 && !state.rescue.active) {
      pirate.fireCooldown = randomRange(1.1, 1.9);
      state.projectiles.push({
        id: `pirate-shot-${pirate.id}-${Date.now()}`,
        owner: "pirate",
        x: pirate.x + Math.cos(desiredAngle) * 30,
        y: pirate.y + Math.sin(desiredAngle) * 30,
        vx: Math.cos(desiredAngle) * PIRATE_SHOT_SPEED + pirate.vx,
        vy: Math.sin(desiredAngle) * PIRATE_SHOT_SPEED + pirate.vy,
        radius: 4,
        life: 1.8,
        damage: 10,
        color: "#ff8f8f"
      });
    }
  });
}

function updateProjectiles(dt) {
  const surviving = [];
  const destroyedProjectileIds = new Set();

  state.projectiles.forEach((shot) => {
    if (destroyedProjectileIds.has(shot.id)) {
      return;
    }

    shot.x += shot.vx * dt;
    shot.y += shot.vy * dt;
    shot.life -= dt;
    if (shot.life <= 0) {
      return;
    }

    if (shot.owner === "player" && shot.role === "attack") {
      const target = state.pirates.find((pirate) => distance(shot, pirate) <= pirate.radius);
      if (target) {
        target.hull -= shot.damage;
        if (target.hull <= 0) {
          destroyPirate(target);
        }
        return;
      }
    }

    if (shot.owner === "player" && shot.role === "intercept") {
      const targetShot = state.projectiles.find(
        (projectile) =>
          projectile.owner === "pirate" &&
          projectile.id !== shot.id &&
          !destroyedProjectileIds.has(projectile.id) &&
          distance(shot, projectile) <= 11
      );
      if (targetShot) {
        destroyedProjectileIds.add(targetShot.id);
        return;
      }
      const emergencyTarget = state.pirates.find((pirate) => distance(shot, pirate) <= pirate.radius);
      if (emergencyTarget) {
        emergencyTarget.hull -= shot.damage * 0.5;
        if (emergencyTarget.hull <= 0) {
          destroyPirate(emergencyTarget);
        }
        return;
      }
    }

    if (shot.owner === "pirate" && distance(shot, state.player) <= 22) {
      damagePlayer(shot.damage, "Pirate fire");
      markUiDirty();
      return;
    }

    surviving.push(shot);
  });

  state.projectiles = surviving;
}

function updateLoot(dt) {
  const collectedIds = new Set();

  state.lootDrops.forEach((drop) => {
    if (collectedIds.has(drop.id)) {
      return;
    }

    const tractorActive = state.player.upgrades.includes("tractorBeam");
    const pullDistance = distance(state.player, drop);
    if (tractorActive && pullDistance <= state.player.scoopRange * 2.2) {
      const dx = state.player.x - drop.x;
      const dy = state.player.y - drop.y;
      const pullScale = clamp(1 - pullDistance / (state.player.scoopRange * 2.2), 0.08, 1);
      drop.vx += (dx / Math.max(pullDistance, 1)) * 80 * pullScale * dt;
      drop.vy += (dy / Math.max(pullDistance, 1)) * 80 * pullScale * dt;
    }

    drop.pulse += dt * 2.4;
    drop.x += drop.vx * dt;
    drop.y += drop.vy * dt;
    drop.vx *= 0.985;
    drop.vy *= 0.985;

    if (!state.dockedStationId && distance(state.player, drop) <= Math.max(20, state.player.scoopRange * 0.42)) {
      collectLootDrop(drop);
      collectedIds.add(drop.id);
    }
  });
}

function worldToScreen(worldX, worldY) {
  const zoom = state.player.zoom;
  return {
    x: (worldX - state.player.x) * zoom + canvas.clientWidth / 2,
    y: (worldY - state.player.y) * zoom + canvas.clientHeight / 2
  };
}

function getNodeDisplayPrice(node) {
  const nearestStation = STATIONS
    .map((station) => ({ station, dist: distance(node, station) }))
    .sort((a, b) => a.dist - b.dist)[0]?.station;

  return nearestStation ? marketPrice(nearestStation, node.goodId) : GOODS[node.goodId].basePrice;
}

function hideResourceContextMenu() {
  state.contextMenu.visible = false;
  state.contextMenu.resourceId = null;
  ui.resourceContextMenu.hidden = true;
}

function showResourceContextMenu(node, clientX, clientY) {
  const frameBounds = ui.canvasFrame.getBoundingClientRect();
  const left = clamp(clientX - frameBounds.left, 12, Math.max(12, frameBounds.width - 252));
  const top = clamp(clientY - frameBounds.top, 12, Math.max(12, frameBounds.height - 210));
  const requirement = getRequiredUpgradeForGood(node.goodId);
  const nearestStation = getNearestStation().station;
  const nodePrice = nearestStation ? marketPrice(nearestStation, node.goodId) : GOODS[node.goodId].basePrice;

  state.contextMenu.visible = true;
  state.contextMenu.resourceId = node.id;
  state.contextMenu.x = left;
  state.contextMenu.y = top;
  ui.resourceContextMenu.hidden = false;
  ui.resourceContextMenu.style.left = `${left}px`;
  ui.resourceContextMenu.style.top = `${top}px`;
  ui.resourceContextTitle.textContent = GOODS[node.goodId].name;
  ui.resourceContextDetail.textContent = `${node.quantity} units | ${node.giant ? "Capital rock" : "Field node"} | ${nodePrice} cr${requirement ? ` | Needs ${UPGRADE_DEFS[requirement].name}` : ""}`;
  ui.resourceMineButton.disabled = !hasMiningAccessForGood(node.goodId);
}

function findClickedStation(clientX, clientY) {
  const bounds = canvas.getBoundingClientRect();
  const x = clientX - bounds.left;
  const y = clientY - bounds.top;

  return STATIONS
    .map((station) => ({
      station,
      screen: worldToScreen(station.x, station.y)
    }))
    .find(({ station, screen }) => distance({ x, y }, { x: screen.x, y: screen.y }) <= station.radius * state.player.zoom + 18)?.station || null;
}

function findClickedResource(clientX, clientY) {
  const bounds = canvas.getBoundingClientRect();
  const x = clientX - bounds.left;
  const y = clientY - bounds.top;

  return state.resourceNodes
    .map((node) => {
      const screen = worldToScreen(node.x, node.y);
      const hitRadius = Math.max(14, node.radius * state.player.zoom + (node.giant ? 16 : 8));
      return { node, screen, hitRadius, dist: distance({ x, y }, screen) };
    })
    .filter(({ screen, hitRadius, dist }) =>
      screen.x >= -hitRadius && screen.x <= canvas.clientWidth + hitRadius &&
      screen.y >= -hitRadius && screen.y <= canvas.clientHeight + hitRadius &&
      dist <= hitRadius
    )
    .sort((a, b) => a.dist - b.dist)[0]?.node || null;
}

function drawBackground(time) {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  const baseGradient = ctx.createLinearGradient(0, 0, canvas.clientWidth, canvas.clientHeight);
  baseGradient.addColorStop(0, "#050913");
  baseGradient.addColorStop(0.45, "#08101d");
  baseGradient.addColorStop(1, "#03060d");
  ctx.fillStyle = baseGradient;
  ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  ctx.save();
  ctx.translate(canvas.clientWidth * 0.52, canvas.clientHeight * 0.48);
  ctx.rotate(-0.34);
  const galacticBand = ctx.createLinearGradient(-canvas.clientWidth * 0.7, 0, canvas.clientWidth * 0.7, 0);
  galacticBand.addColorStop(0, "rgba(0, 0, 0, 0)");
  galacticBand.addColorStop(0.18, "rgba(88, 118, 185, 0.05)");
  galacticBand.addColorStop(0.5, "rgba(171, 196, 255, 0.16)");
  galacticBand.addColorStop(0.82, "rgba(102, 128, 191, 0.05)");
  galacticBand.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = galacticBand;
  ctx.fillRect(-canvas.clientWidth * 0.7, -canvas.clientHeight * 0.16, canvas.clientWidth * 1.4, canvas.clientHeight * 0.32);

  const dustLane = ctx.createLinearGradient(-canvas.clientWidth * 0.64, 0, canvas.clientWidth * 0.64, 0);
  dustLane.addColorStop(0, "rgba(0, 0, 0, 0)");
  dustLane.addColorStop(0.28, "rgba(10, 11, 17, 0.16)");
  dustLane.addColorStop(0.5, "rgba(12, 10, 16, 0.28)");
  dustLane.addColorStop(0.72, "rgba(10, 11, 17, 0.16)");
  dustLane.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = dustLane;
  ctx.fillRect(-canvas.clientWidth * 0.64, -canvas.clientHeight * 0.05, canvas.clientWidth * 1.28, canvas.clientHeight * 0.1);
  ctx.restore();

  const galacticGlow = ctx.createRadialGradient(
    canvas.clientWidth * 0.58,
    canvas.clientHeight * 0.46,
    40,
    canvas.clientWidth * 0.58,
    canvas.clientHeight * 0.46,
    canvas.clientWidth * 0.78
  );
  galacticGlow.addColorStop(0, "rgba(121, 162, 255, 0.18)");
  galacticGlow.addColorStop(0.42, "rgba(66, 106, 189, 0.1)");
  galacticGlow.addColorStop(1, "rgba(3, 7, 16, 0)");
  ctx.fillStyle = galacticGlow;
  ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  const nebulaA = ctx.createRadialGradient(
    canvas.clientWidth * 0.24,
    canvas.clientHeight * 0.28,
    24,
    canvas.clientWidth * 0.24,
    canvas.clientHeight * 0.28,
    canvas.clientWidth * 0.32
  );
  nebulaA.addColorStop(0, "rgba(107, 163, 255, 0.08)");
  nebulaA.addColorStop(0.6, "rgba(57, 87, 148, 0.04)");
  nebulaA.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = nebulaA;
  ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  const nebulaB = ctx.createRadialGradient(
    canvas.clientWidth * 0.8,
    canvas.clientHeight * 0.72,
    20,
    canvas.clientWidth * 0.8,
    canvas.clientHeight * 0.72,
    canvas.clientWidth * 0.28
  );
  nebulaB.addColorStop(0, "rgba(149, 117, 255, 0.06)");
  nebulaB.addColorStop(0.62, "rgba(79, 57, 128, 0.03)");
  nebulaB.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = nebulaB;
  ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  const nebulaC = ctx.createRadialGradient(
    canvas.clientWidth * 0.46,
    canvas.clientHeight * 0.58,
    18,
    canvas.clientWidth * 0.46,
    canvas.clientHeight * 0.58,
    canvas.clientWidth * 0.24
  );
  nebulaC.addColorStop(0, "rgba(255, 214, 145, 0.045)");
  nebulaC.addColorStop(0.5, "rgba(170, 113, 72, 0.026)");
  nebulaC.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = nebulaC;
  ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  const haze = ctx.createLinearGradient(0, 0, 0, canvas.clientHeight);
  haze.addColorStop(0, "rgba(186, 212, 255, 0.02)");
  haze.addColorStop(0.5, "rgba(0, 0, 0, 0)");
  haze.addColorStop(1, "rgba(126, 94, 164, 0.03)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  state.stars.forEach((star, index) => {
    const x = (star.x - state.player.x * 0.1 + canvas.clientWidth * 4) % canvas.clientWidth;
    const y = (star.y - state.player.y * 0.1 + canvas.clientHeight * 4) % canvas.clientHeight;
    const alpha = star.alpha + Math.sin(time * 0.001 + index) * 0.1;
    ctx.beginPath();
    ctx.fillStyle = `rgba(226, 236, 255, ${Math.max(0.1, alpha)})`;
    ctx.arc(x, y, star.size, 0, Math.PI * 2);
    ctx.fill();
  });

  for (let i = 0; i < 18; i += 1) {
    const drift = (time * 0.002 + i * 73.1) % (canvas.clientWidth + 280);
    const x = drift - 140;
    const y = canvas.clientHeight * (0.18 + (i % 6) * 0.12) + Math.sin(time * 0.0007 + i) * 18;
    const radius = 28 + (i % 5) * 12;
    const cloud = ctx.createRadialGradient(x, y, 0, x, y, radius);
    cloud.addColorStop(0, i % 3 === 0 ? "rgba(151, 187, 255, 0.03)" : i % 3 === 1 ? "rgba(190, 158, 255, 0.026)" : "rgba(255, 211, 166, 0.024)");
    cloud.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = cloud;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(125, 181, 255, 0.035)";
  ctx.lineWidth = 1;
  const spacing = 120 * state.player.zoom;
  for (let x = ((-state.player.x % spacing) + spacing) % spacing; x < canvas.clientWidth; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.clientHeight);
    ctx.stroke();
  }

  for (let y = ((-state.player.y % spacing) + spacing) % spacing; y < canvas.clientHeight; y += spacing) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.clientWidth, y);
    ctx.stroke();
  }
}

function drawScannerRing() {
  ctx.beginPath();
  ctx.strokeStyle = "rgba(148, 198, 255, 0.16)";
  ctx.lineWidth = 1;
  ctx.arc(
    canvas.clientWidth / 2,
    canvas.clientHeight / 2,
    Math.min(state.player.scannerRange * state.player.zoom, 340 * state.player.zoom),
    0,
    Math.PI * 2
  );
  ctx.stroke();
}

function drawStations() {
  STATIONS.forEach((station) => {
    const screen = worldToScreen(station.x, station.y);
    const visibleRadius = station.radius * state.player.zoom;
    if (screen.x < -180 || screen.x > canvas.clientWidth + 180 || screen.y < -180 || screen.y > canvas.clientHeight + 180) {
      return;
    }

    ctx.save();
    ctx.translate(screen.x, screen.y);

    ctx.beginPath();
    ctx.fillStyle = "rgba(3, 8, 16, 0.8)";
    ctx.arc(0, 0, visibleRadius * 1.24, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(station.id === "vault" ? Math.PI / 4 : station.id === "harrow" ? -0.18 : 0.16);
    ctx.fillStyle = "rgba(10, 18, 31, 0.96)";
    ctx.fillRect(-visibleRadius * 0.1, -visibleRadius * 1.08, visibleRadius * 0.2, visibleRadius * 2.16);
    ctx.fillRect(-visibleRadius * 1.14, -visibleRadius * 0.09, visibleRadius * 2.28, visibleRadius * 0.18);

    ctx.fillStyle = "rgba(194, 206, 222, 0.14)";
    ctx.fillRect(-visibleRadius * 0.08, -visibleRadius * 1.02, visibleRadius * 0.16, visibleRadius * 0.42);
    ctx.fillRect(-visibleRadius * 0.08, visibleRadius * 0.6, visibleRadius * 0.16, visibleRadius * 0.42);

    ctx.fillStyle = "rgba(22, 32, 49, 0.98)";
    ctx.beginPath();
    ctx.moveTo(0, -visibleRadius * 0.74);
    ctx.lineTo(visibleRadius * 0.58, 0);
    ctx.lineTo(0, visibleRadius * 0.74);
    ctx.lineTo(-visibleRadius * 0.58, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(59, 72, 92, 0.96)";
    for (let i = -2; i <= 2; i += 1) {
      const wingY = i * visibleRadius * 0.26;
      ctx.fillRect(-visibleRadius * 0.9, wingY - visibleRadius * 0.06, visibleRadius * 0.26, visibleRadius * 0.12);
      ctx.fillRect(visibleRadius * 0.64, wingY - visibleRadius * 0.06, visibleRadius * 0.26, visibleRadius * 0.12);
    }

    ctx.strokeStyle = "rgba(225, 235, 255, 0.13)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-visibleRadius * 0.42, -visibleRadius * 0.46);
    ctx.lineTo(visibleRadius * 0.42, -visibleRadius * 0.46);
    ctx.moveTo(-visibleRadius * 0.38, 0);
    ctx.lineTo(visibleRadius * 0.38, 0);
    ctx.moveTo(-visibleRadius * 0.42, visibleRadius * 0.46);
    ctx.lineTo(visibleRadius * 0.42, visibleRadius * 0.46);
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = `${station.hue}8c`;
    ctx.lineWidth = state.autopilot.stationId === station.id ? 3.4 : 2.2;
    ctx.arc(0, 0, visibleRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = `${station.hue}3f`;
    ctx.lineWidth = 1.4;
    ctx.arc(0, 0, visibleRadius * 0.68, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.fillStyle = "rgba(14, 22, 35, 0.92)";
    ctx.arc(0, 0, 14 * state.player.zoom, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = "rgba(218, 231, 255, 0.9)";
    ctx.arc(0, 0, 11 * state.player.zoom, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = station.hue;
    ctx.arc(0, 0, 8 * state.player.zoom, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#e2ecff";
    ctx.font = `${Math.max(12, 15 * state.player.zoom)}px "Rajdhani", sans-serif`;
    ctx.fillText(station.name, screen.x + 16 * state.player.zoom, screen.y - 8 * state.player.zoom);

    if (state.autopilot.stationId === station.id) {
      ctx.fillStyle = "#ffcb77";
      ctx.fillText("AUTOPILOT", screen.x + 16 * state.player.zoom, screen.y + 10 * state.player.zoom);
    }
  });
}

function drawPirates() {
  state.pirates.forEach((pirate) => {
    const screen = worldToScreen(pirate.x, pirate.y);
    if (screen.x < -100 || screen.x > canvas.clientWidth + 100 || screen.y < -100 || screen.y > canvas.clientHeight + 100) {
      return;
    }

    ctx.save();
    ctx.translate(screen.x, screen.y);
    ctx.rotate(pirate.angle + Math.PI / 2);

    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(12, -10);
    ctx.lineTo(16, 8);
    ctx.lineTo(8, 18);
    ctx.lineTo(-8, 18);
    ctx.lineTo(-16, 8);
    ctx.lineTo(-12, -10);
    ctx.closePath();
    ctx.fillStyle = "#59242d";
    ctx.fill();

    ctx.fillStyle = "#8d3947";
    ctx.fillRect(-4, -18, 8, 30);
    ctx.fillStyle = "#c98f95";
    ctx.fillRect(-3, -14, 6, 12);

    ctx.beginPath();
    ctx.moveTo(-16, 12);
    ctx.lineTo(-26, 18);
    ctx.moveTo(16, 12);
    ctx.lineTo(26, 18);
    ctx.strokeStyle = "#d9818f";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.restore();

    ctx.strokeStyle = "rgba(255, 143, 143, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(screen.x - 18, screen.y - 32, 36, 5);
    ctx.fillStyle = "rgba(255, 143, 143, 0.8)";
    ctx.fillRect(screen.x - 18, screen.y - 32, 36 * clamp(pirate.hull / 50, 0, 1), 5);
  });
}

function drawNpcShips() {
  state.npcShips.forEach((ship) => {
    const screen = worldToScreen(ship.x, ship.y);
    if (screen.x < -90 || screen.x > canvas.clientWidth + 90 || screen.y < -90 || screen.y > canvas.clientHeight + 90) {
      return;
    }

    const cargoColor = GOODS[ship.cargoType].color;
    ctx.save();
    ctx.translate(screen.x, screen.y);
    ctx.rotate(ship.angle + Math.PI / 2);

    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(9, -10);
    ctx.lineTo(11, 8);
    ctx.lineTo(0, 18);
    ctx.lineTo(-11, 8);
    ctx.lineTo(-9, -10);
    ctx.closePath();
    ctx.fillStyle = "#bcc7d8";
    ctx.fill();

    ctx.fillStyle = "#5e6c7c";
    ctx.fillRect(-5, -10, 10, 22);
    ctx.fillStyle = "rgba(238, 246, 255, 0.24)";
    ctx.fillRect(-2, -16, 4, 16);
    ctx.fillStyle = cargoColor;
    ctx.fillRect(-12, 6, 4, 11);
    ctx.fillRect(8, 6, 4, 11);

    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-4, 15);
    ctx.lineTo(0, 24 + Math.sin(ship.pulse) * 4);
    ctx.lineTo(4, 15);
    ctx.closePath();
    ctx.fillStyle = "rgba(123, 216, 255, 0.75)";
    ctx.fill();

    ctx.restore();
  });
}

function drawAlliedShips() {
  getActivePeers().forEach((peer) => {
    const screen = worldToScreen(peer.x, peer.y);
    if (screen.x < -110 || screen.x > canvas.clientWidth + 110 || screen.y < -110 || screen.y > canvas.clientHeight + 110) {
      return;
    }

    ctx.save();
    ctx.translate(screen.x, screen.y);
    ctx.rotate((peer.angle || 0) + Math.PI / 2);

    ctx.beginPath();
    ctx.fillStyle = "rgba(123, 216, 255, 0.18)";
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(11, -8);
    ctx.lineTo(13, 11);
    ctx.lineTo(0, 18);
    ctx.lineTo(-13, 11);
    ctx.lineTo(-11, -8);
    ctx.closePath();
    ctx.fillStyle = "#d9e8f7";
    ctx.fill();

    ctx.fillStyle = "#85c9df";
    ctx.fillRect(-3, -12, 6, 18);
    ctx.restore();

    ctx.fillStyle = "#dff4ff";
    ctx.font = `${Math.max(11, 12 * state.player.zoom)}px "Rajdhani", sans-serif`;
    ctx.fillText(peer.name || "Wingmate", screen.x + 18, screen.y - 10);
  });
}

function drawLootDrops() {
  state.lootDrops.forEach((drop) => {
    const screen = worldToScreen(drop.x, drop.y);
    if (screen.x < -80 || screen.x > canvas.clientWidth + 80 || screen.y < -80 || screen.y > canvas.clientHeight + 80) {
      return;
    }

    const pulse = 1 + Math.sin(drop.pulse) * 0.18;
    const color = drop.type === "credits" ? "#ffcb77" : drop.type === "fuel" ? "#83e6a3" : GOODS[drop.goodId].color;

    ctx.beginPath();
    ctx.fillStyle = `${color}33`;
    ctx.arc(screen.x, screen.y, 12 * pulse * state.player.zoom, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(screen.x, screen.y);
    ctx.rotate(drop.pulse * 0.25);
    ctx.fillStyle = color;
    ctx.fillRect(-5, -5, 10, 10);
    ctx.restore();
  });
}

function drawProjectiles() {
  state.projectiles.forEach((shot) => {
    const screen = worldToScreen(shot.x, shot.y);
    ctx.beginPath();
    ctx.fillStyle = shot.color;
    ctx.arc(screen.x, screen.y, shot.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawResources(time) {
  state.resourceNodes.forEach((node) => {
    const screen = worldToScreen(node.x, node.y);
    const outerRadius = node.radius * state.player.zoom;
    if (screen.x < -outerRadius || screen.x > canvas.clientWidth + outerRadius || screen.y < -outerRadius || screen.y > canvas.clientHeight + outerRadius) {
      return;
    }

    const active = node.id === state.activeResourceId || node.id === state.miningTargetId;
    const pulse = 1 + Math.sin(time * 0.003 + node.pulse) * 0.14;
    const resource = GOODS[node.goodId];
    const color = resource.color;
    const depletion = clamp(node.quantity / node.maxQuantity, 0.24, 1);
    const glowRadius = Math.max(14, node.radius * 0.95 * pulse * state.player.zoom * depletion);
    const coreRadius = Math.max(5, node.radius * 0.48 * state.player.zoom * depletion);

    ctx.beginPath();
    ctx.fillStyle = active ? resource.glow : `${color}33`;
    ctx.arc(screen.x, screen.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(screen.x, screen.y);
    ctx.rotate(node.pulse * 0.22);

    if (node.giant) {
      ctx.beginPath();
      ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
      ctx.ellipse(4, coreRadius * 0.38, coreRadius * 1.18, coreRadius * 0.82, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-coreRadius * 0.76, -coreRadius * 0.3);
      ctx.lineTo(-coreRadius * 0.26, -coreRadius * 0.96);
      ctx.lineTo(coreRadius * 0.66, -coreRadius * 0.74);
      ctx.lineTo(coreRadius, -coreRadius * 0.08);
      ctx.lineTo(coreRadius * 0.56, coreRadius * 0.88);
      ctx.lineTo(-coreRadius * 0.42, coreRadius);
      ctx.lineTo(-coreRadius, coreRadius * 0.18);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.moveTo(-coreRadius * 0.24, -coreRadius * 0.62);
      ctx.lineTo(coreRadius * 0.28, -coreRadius * 0.76);
      ctx.lineTo(coreRadius * 0.48, -coreRadius * 0.3);
      ctx.lineTo(0, -coreRadius * 0.16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = active ? "rgba(255,255,255,0.38)" : "rgba(255,255,255,0.18)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.strokeStyle = "rgba(22, 28, 36, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-coreRadius * 0.56, -coreRadius * 0.12);
      ctx.lineTo(-coreRadius * 0.08, coreRadius * 0.22);
      ctx.lineTo(coreRadius * 0.34, coreRadius * 0.08);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
      ctx.ellipse(2, coreRadius * 0.26, coreRadius * 0.92, coreRadius * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.arc(0, 0, coreRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.arc(-coreRadius * 0.24, -coreRadius * 0.3, coreRadius * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (node.goodId === "ore") {
      ctx.strokeStyle = "#f1c793";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(screen.x - coreRadius * 0.7, screen.y + 1);
      ctx.lineTo(screen.x, screen.y - coreRadius * 0.86);
      ctx.lineTo(screen.x + coreRadius * 0.85, screen.y + coreRadius * 0.42);
      ctx.stroke();
    }

    if (node.goodId === "salvage") {
      ctx.strokeStyle = "#d7f4ff";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(screen.x - coreRadius * 0.58, screen.y - coreRadius * 0.58, coreRadius * 1.16, coreRadius * 1.16);
    }

    if (node.goodId === "data") {
      ctx.strokeStyle = "#e2d2ff";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(screen.x, screen.y - coreRadius * 0.9);
      ctx.lineTo(screen.x + coreRadius * 0.72, screen.y + coreRadius * 0.72);
      ctx.lineTo(screen.x - coreRadius * 0.72, screen.y + coreRadius * 0.72);
      ctx.closePath();
      ctx.stroke();
    }

    if (node.goodId === "fuelCells") {
      ctx.strokeStyle = "#d7ffe4";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, coreRadius * 0.65, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (node.goodId === "gold") {
      ctx.strokeStyle = "#fff1a6";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(screen.x, screen.y - coreRadius * 0.9);
      ctx.lineTo(screen.x + coreRadius * 0.9, screen.y);
      ctx.lineTo(screen.x, screen.y + coreRadius * 0.9);
      ctx.lineTo(screen.x - coreRadius * 0.9, screen.y);
      ctx.closePath();
      ctx.stroke();
    }

    if (node.goodId === "gas") {
      ctx.strokeStyle = "#d3fffb";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(screen.x - coreRadius * 0.3, screen.y + 1, coreRadius * 0.5, 0, Math.PI * 2);
      ctx.arc(screen.x + coreRadius * 0.42, screen.y - coreRadius * 0.3, coreRadius * 0.65, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (node.goodId === "iridium") {
      ctx.strokeStyle = "#ffd3ee";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(screen.x, screen.y - 7);
      ctx.lineTo(screen.x + 6, screen.y - 1);
      ctx.lineTo(screen.x + 4, screen.y + 7);
      ctx.lineTo(screen.x - 4, screen.y + 7);
      ctx.lineTo(screen.x - 6, screen.y - 1);
      ctx.closePath();
      ctx.stroke();
    }

    const nodePrice = getNodeDisplayPrice(node);
    const inaccessible = !hasMiningAccessForGood(node.goodId);
    const labelY = screen.y + glowRadius + 12;
    const labelText = `${nodePrice} cr`;
    const fontSize = Math.max(10, 11 * state.player.zoom);
    ctx.font = `${fontSize}px "Rajdhani", sans-serif`;
    const labelWidth = Math.max(52, 14 + ctx.measureText(labelText).width);
    ctx.fillStyle = inaccessible ? "rgba(16, 8, 10, 0.84)" : "rgba(4, 9, 16, 0.78)";
    ctx.fillRect(screen.x - labelWidth / 2, labelY - 10, labelWidth, 14);
    ctx.fillStyle = inaccessible ? "#ff9d9d" : nodePrice >= 200 ? "#ffcb77" : "#d9edf7";
    ctx.textAlign = "center";
    ctx.fillText(labelText, screen.x, labelY);
    ctx.textAlign = "start";
  });
}

function drawShip() {
  const cx = canvas.clientWidth / 2;
  const cy = canvas.clientHeight / 2;
  const upgrades = new Set(state.player.upgrades);
  const isMiningHull = state.starterShipId === "mining";
  const isExplorerHull = state.starterShipId === "explorer";
  const isTierTwoMiningHull = isMiningHull && upgrades.has("refineryBargeHull");
  const cargoPodCount = getUpgradeInstallCount("cargoPod");
  const miningLanceCount = getUpgradeInstallCount("miningLance");
  const fuelTankCount = getUpgradeInstallCount("fuelTank");
  const shipScale = isTierTwoMiningHull ? 0.8 : isMiningHull ? 0.86 : 0.98;
  const hullStretch = 1.05;
  const beamWidth = isTierTwoMiningHull ? 0.92 : isMiningHull ? 0.82 : 0.95;
  const bodyLength = isTierTwoMiningHull ? 118 : isMiningHull ? 112 : 106;
  const tailLength = isTierTwoMiningHull ? 42 : isMiningHull ? 38 : 36;
  const wingOffset = isTierTwoMiningHull ? 2 : 8;
  const cargoShellWidth = Math.min(cargoPodCount, 8) * (isTierTwoMiningHull ? 0.85 : 2.3);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(shipScale * beamWidth, shipScale * hullStretch);
  ctx.rotate(state.player.angle + Math.PI / 2);

  ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
  ctx.beginPath();
  ctx.ellipse(0, 16, isTierTwoMiningHull ? 64 : 54, bodyLength * 0.54, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isTierTwoMiningHull) {
    ctx.fillStyle = "#1a1d22";
    ctx.fillRect(-42, -86, 84, 156);
    ctx.fillStyle = "#ece6d5";
    ctx.beginPath();
    ctx.moveTo(0, -bodyLength);
    ctx.lineTo(18, -bodyLength + 7);
    ctx.lineTo(32, -92);
    ctx.lineTo(38, 58);
    ctx.lineTo(18, tailLength + 18);
    ctx.lineTo(-18, tailLength + 18);
    ctx.lineTo(-38, 58);
    ctx.lineTo(-32, -92);
    ctx.lineTo(-18, -bodyLength + 7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.stroke();
    ctx.fillStyle = "#b59655";
    ctx.fillRect(-4, -bodyLength + 16, 8, bodyLength + tailLength + 2);
    for (let y = -78; y < tailLength + 10; y += 18) {
      ctx.fillRect(-28, y, 56, 2);
    }
    ctx.fillStyle = "#202329";
    for (let y = -72; y <= 52; y += 24) {
      ctx.fillRect(-48, y, 10, 12);
      ctx.fillRect(38, y, 10, 12);
    }
    ctx.fillStyle = "#2a2d33";
    for (let y = -62; y <= 46; y += 28) {
      ctx.fillRect(-62, y, 14, 18);
      ctx.fillRect(48, y, 14, 18);
    }
  }

  ctx.beginPath();
  ctx.moveTo(0, -bodyLength);
  ctx.lineTo(14, -bodyLength + 16);
  ctx.lineTo(28, -70);
  ctx.lineTo(38, -12);
  ctx.lineTo(34, 18 + wingOffset);
  ctx.lineTo(20, tailLength + 6);
  ctx.lineTo(12, tailLength + 28);
  ctx.lineTo(-12, tailLength + 28);
  ctx.lineTo(-20, tailLength + 6);
  ctx.lineTo(-34, 18 + wingOffset);
  ctx.lineTo(-38, -12);
  ctx.lineTo(-28, -70);
  ctx.lineTo(-14, -bodyLength + 16);
  ctx.closePath();
  const hullGradient = ctx.createLinearGradient(-20, -bodyLength, 20, tailLength + 36);
  if (isMiningHull) {
    hullGradient.addColorStop(0, "#f8f4e7");
    hullGradient.addColorStop(0.28, "#d9d5c5");
    hullGradient.addColorStop(0.54, "#8b8574");
    hullGradient.addColorStop(1, "#151b25");
  } else if (isExplorerHull) {
    hullGradient.addColorStop(0, "#eef2f8");
    hullGradient.addColorStop(0.46, "#a8b2bf");
    hullGradient.addColorStop(0.72, "#536173");
    hullGradient.addColorStop(1, "#171f2b");
  } else {
    hullGradient.addColorStop(0, "#dfe4ea");
    hullGradient.addColorStop(0.55, "#97a4b2");
    hullGradient.addColorStop(1, "#1d2632");
  }
  ctx.fillStyle = hullGradient;
  ctx.fill();
  ctx.strokeStyle = "rgba(214, 238, 255, 0.2)";
  ctx.lineWidth = 1.7;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -bodyLength + 10);
  ctx.lineTo(11, -82);
  ctx.lineTo(15, -16);
  ctx.lineTo(12, 32);
  ctx.lineTo(0, tailLength + 8);
  ctx.lineTo(-12, 32);
  ctx.lineTo(-15, -16);
  ctx.lineTo(-11, -82);
  ctx.closePath();
  ctx.fillStyle = isMiningHull ? "#1d2430" : isExplorerHull ? "#232f3f" : "#253140";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -bodyLength + 20);
  ctx.lineTo(16, -bodyLength + 46);
  ctx.lineTo(12, -94);
  ctx.lineTo(-12, -94);
  ctx.lineTo(-16, -bodyLength + 46);
  ctx.closePath();
  ctx.fillStyle = isMiningHull ? "#c9b98d" : isExplorerHull ? "#d2deea" : "#bac8d5";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-18, -52);
  ctx.lineTo(-6, -66);
  ctx.lineTo(18, -54);
  ctx.lineTo(12, -34);
  ctx.lineTo(-14, -34);
  ctx.closePath();
  ctx.fillStyle = isMiningHull ? "rgba(236, 231, 214, 0.82)" : isExplorerHull ? "rgba(213, 223, 234, 0.82)" : "rgba(205, 215, 224, 0.8)";
  ctx.fill();

  ctx.fillStyle = isMiningHull ? "#202329" : isExplorerHull ? "#31485b" : "#425364";
  ctx.fillRect(-30, -50, 60, 18);
  ctx.fillRect(-24, -12, 48, 16);
  ctx.fillRect(-16, 18, 32, 12);
  ctx.fillRect(-9, 34, 18, 10);

  if (cargoPodCount > 0) {
    ctx.fillStyle = isMiningHull ? "#2a2e34" : "#506273";
    ctx.beginPath();
    ctx.moveTo(-32 - cargoShellWidth, -44);
    ctx.lineTo(-30, -50);
    ctx.lineTo(-24, 40);
    ctx.lineTo(-26 - cargoShellWidth * 0.8, 58);
    ctx.lineTo(-38 - cargoShellWidth, 8);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(32 + cargoShellWidth, -44);
    ctx.lineTo(30, -50);
    ctx.lineTo(24, 40);
    ctx.lineTo(26 + cargoShellWidth * 0.8, 58);
    ctx.lineTo(38 + cargoShellWidth, 8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isMiningHull ? "#b8964b" : "#7bd8ff";
    for (let i = 0; i < Math.min(cargoPodCount, 8); i += 1) {
      const strapY = -34 + i * 12;
      ctx.fillRect(-30 - cargoShellWidth, strapY, 12 + cargoShellWidth * 0.45, 2);
      ctx.fillRect(18 + cargoShellWidth * 0.1, strapY, 12 + cargoShellWidth * 0.45, 2);
    }
  }

  ctx.fillStyle = isMiningHull ? "#f2eedf" : isExplorerHull ? "#d9f4ff" : "#31414f";
  ctx.beginPath();
  ctx.moveTo(-24, -bodyLength + 42);
  ctx.lineTo(-8, -92);
  ctx.lineTo(10, -92);
  ctx.lineTo(24, -bodyLength + 46);
  ctx.lineTo(14, -56);
  ctx.lineTo(-14, -56);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = isMiningHull ? "#101318" : isExplorerHull ? "#274154" : "#3c4d5d";
  ctx.fillRect(-10, tailLength - 2, 20, 22);

  ctx.fillStyle = isMiningHull ? "#8f7a4f" : isExplorerHull ? "#58cbe7" : "#273746";
  ctx.fillRect(-6, -102, 12, 164);
  ctx.fillRect(-22, 6, 44, 7);
  ctx.fillRect(-18, 32, 36, 8);

  ctx.fillStyle = isMiningHull ? "#1b1e23" : isExplorerHull ? "#567a94" : "#4f6477";
  ctx.beginPath();
  ctx.moveTo(-18, -16);
  ctx.lineTo(-44, 8);
  ctx.lineTo(-34, 28 + wingOffset);
  ctx.lineTo(-14, 18 + wingOffset);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(18, -16);
  ctx.lineTo(44, 8);
  ctx.lineTo(34, 28 + wingOffset);
  ctx.lineTo(14, 18 + wingOffset);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = isMiningHull ? "#15181d" : isExplorerHull ? "#4c6981" : "#556575";
  ctx.beginPath();
  ctx.moveTo(-50, -6);
  ctx.lineTo(-24, 4);
  ctx.lineTo(-18, 28 + wingOffset);
  ctx.lineTo(-44, 26 + wingOffset);
  ctx.lineTo(-60, 10);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(50, -6);
  ctx.lineTo(24, 4);
  ctx.lineTo(18, 28 + wingOffset);
  ctx.lineTo(44, 26 + wingOffset);
  ctx.lineTo(60, 10);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = isMiningHull ? "#26292f" : isExplorerHull ? "#3e5970" : "#394959";
  ctx.fillRect(-24, -74, 8, 30);
  ctx.fillRect(16, -68, 8, 26);
  ctx.fillRect(-28, 0, 10, 22);
  ctx.fillRect(18, 6, 10, 24);
  ctx.fillRect(-36, 36, 12, 20);
  ctx.fillRect(24, 36, 12, 20);

  if (isMiningHull) {
    ctx.fillStyle = "rgba(20, 20, 20, 0.34)";
    ctx.fillRect(-28, -56, 56, 12);
    ctx.fillRect(-20, -2, 40, 10);
    ctx.fillRect(-14, 24, 28, 8);
    ctx.fillStyle = "#b8892d";
    ctx.fillRect(-26, -46, 52, 5);
    ctx.fillRect(-18, 8, 36, 4);
    ctx.fillRect(-16, 38, 32, 4);
    ctx.strokeStyle = "rgba(32, 24, 10, 0.46)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-18, -72);
    ctx.lineTo(-18, 60);
    ctx.moveTo(18, -66);
    ctx.lineTo(18, 58);
    ctx.moveTo(-34, 4);
    ctx.lineTo(34, 4);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -bodyLength + 8);
    ctx.lineTo(22, -bodyLength + 38);
    ctx.lineTo(28, -74);
    ctx.lineTo(24, 8);
    ctx.lineTo(18, 58);
    ctx.lineTo(8, tailLength + 18);
    ctx.lineTo(-8, tailLength + 18);
    ctx.lineTo(-18, 58);
    ctx.lineTo(-24, 8);
    ctx.lineTo(-28, -74);
    ctx.lineTo(-22, -bodyLength + 38);
    ctx.closePath();
    const shellGradient = ctx.createLinearGradient(0, -bodyLength, 0, tailLength + 24);
    shellGradient.addColorStop(0, "#fffdf6");
    shellGradient.addColorStop(0.52, "#ece5d2");
    shellGradient.addColorStop(1, "#c9b88b");
    ctx.fillStyle = shellGradient;
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.fillStyle = "#ae8e4c";
    ctx.fillRect(-5, -bodyLength + 18, 10, bodyLength + tailLength - 4);
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(-2, -bodyLength + 28, 4, bodyLength + tailLength - 24);

    ctx.strokeStyle = "rgba(115, 96, 55, 0.45)";
    ctx.lineWidth = 1;
    for (let panelY = -bodyLength + 42; panelY < tailLength + 6; panelY += 28) {
      ctx.beginPath();
      ctx.moveTo(-18, panelY);
      ctx.lineTo(18, panelY);
      ctx.stroke();
    }

    ctx.fillStyle = "#17191d";
    ctx.fillRect(-18, tailLength - 2, 36, 12);
    ctx.fillStyle = "#ece3cd";
    ctx.beginPath();
    ctx.moveTo(-14, -bodyLength + 32);
    ctx.lineTo(-8, -bodyLength + 58);
    ctx.lineTo(8, -bodyLength + 58);
    ctx.lineTo(14, -bodyLength + 32);
    ctx.closePath();
    ctx.fill();
  }

  if (isTierTwoMiningHull) {
    ctx.fillStyle = "rgba(12, 14, 18, 0.78)";
    ctx.fillRect(-22, -76, 44, 130);
    ctx.fillStyle = "#d8c79d";
    ctx.beginPath();
    ctx.moveTo(-24, -104);
    ctx.lineTo(-12, -78);
    ctx.lineTo(12, -78);
    ctx.lineTo(24, -104);
    ctx.lineTo(14, -92);
    ctx.lineTo(-14, -92);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#a88a47";
    ctx.fillRect(-3, -110, 6, 166);
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1;
    for (let panelY = -82; panelY <= 44; panelY += 18) {
      ctx.beginPath();
      ctx.moveTo(-20, panelY);
      ctx.lineTo(20, panelY);
      ctx.stroke();
    }
  }

  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-14, -78);
  ctx.lineTo(14, -78);
  ctx.moveTo(-18, -38);
  ctx.lineTo(18, -38);
  ctx.moveTo(-18, -2);
  ctx.lineTo(18, -2);
  ctx.moveTo(-14, 18);
  ctx.lineTo(14, 18);
  ctx.moveTo(-12, 38);
  ctx.lineTo(12, 38);
  ctx.moveTo(-8, tailLength + 10);
  ctx.lineTo(8, tailLength + 10);
  ctx.stroke();

  ctx.strokeStyle = "rgba(18, 24, 32, 0.42)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-6, -98);
  ctx.lineTo(-18, -62);
  ctx.lineTo(-16, -12);
  ctx.lineTo(-10, 34);
  ctx.moveTo(6, -98);
  ctx.lineTo(18, -62);
  ctx.lineTo(16, -12);
  ctx.lineTo(10, 34);
  ctx.moveTo(-26, -20);
  ctx.lineTo(-34, 12);
  ctx.moveTo(26, -20);
  ctx.lineTo(34, 12);
  ctx.stroke();

  ctx.strokeStyle = "rgba(240, 246, 255, 0.12)";
  ctx.beginPath();
  ctx.moveTo(-10, -104);
  ctx.lineTo(-3, -84);
  ctx.lineTo(-5, -26);
  ctx.moveTo(10, -104);
  ctx.lineTo(3, -84);
  ctx.lineTo(5, -26);
  ctx.stroke();

  ctx.fillStyle = isMiningHull ? "#b39e6c" : isExplorerHull ? "#9dbed1" : "#a3b3c5";
  ctx.fillRect(-20, -30, 40, 5);
  ctx.fillStyle = isMiningHull ? "#d4d9df" : isExplorerHull ? "#e0edf4" : "#d0dbe4";
  ctx.fillRect(-18, -26, 36, 3);

  if (cargoPodCount > 0) {
    const cargoHardpoints = isTierTwoMiningHull ? [
      { x: -46, y: -70, w: 12, h: 16, linkX: -28, linkY: -64 },
      { x: 46, y: -70, w: 12, h: 16, linkX: 28, linkY: -64 },
      { x: -48, y: -44, w: 12, h: 16, linkX: -30, linkY: -38 },
      { x: 48, y: -44, w: 12, h: 16, linkX: 30, linkY: -38 },
      { x: -50, y: -18, w: 12, h: 16, linkX: -32, linkY: -12 },
      { x: 50, y: -18, w: 12, h: 16, linkX: 32, linkY: -12 },
      { x: -50, y: 8, w: 12, h: 16, linkX: -32, linkY: 14 },
      { x: 50, y: 8, w: 12, h: 16, linkX: 32, linkY: 14 },
      { x: -48, y: 34, w: 12, h: 16, linkX: -30, linkY: 40 },
      { x: 48, y: 34, w: 12, h: 16, linkX: 30, linkY: 40 },
      { x: -42, y: 60, w: 12, h: 16, linkX: -24, linkY: 58 },
      { x: 42, y: 60, w: 12, h: 16, linkX: 24, linkY: 58 },
      { x: -18, y: 82, w: 12, h: 16, linkX: -8, linkY: 70 },
      { x: 18, y: 82, w: 12, h: 16, linkX: 8, linkY: 70 },
      { x: 0, y: 102, w: 14, h: 18, linkX: 0, linkY: 84 }
    ] : [
      { x: -34 - cargoShellWidth * 0.55, y: -44, w: 10, h: 20, linkX: -20, linkY: -40 },
      { x: 34 + cargoShellWidth * 0.55, y: -42, w: 10, h: 20, linkX: 20, linkY: -38 },
      { x: -36 - cargoShellWidth * 0.72, y: -8, w: 11, h: 22, linkX: -22, linkY: -4 },
      { x: 36 + cargoShellWidth * 0.72, y: 0, w: 11, h: 22, linkX: 22, linkY: 4 },
      { x: -38 - cargoShellWidth * 0.84, y: 26, w: 12, h: 24, linkX: -24, linkY: 22 },
      { x: 38 + cargoShellWidth * 0.84, y: 30, w: 12, h: 24, linkX: 24, linkY: 26 },
      { x: -30 - cargoShellWidth * 0.5, y: 56, w: 11, h: 20, linkX: -16, linkY: 50 },
      { x: 30 + cargoShellWidth * 0.5, y: 58, w: 11, h: 20, linkX: 16, linkY: 52 },
      { x: -18, y: 84, w: 10, h: 18, linkX: -8, linkY: 74 },
      { x: 18, y: 86, w: 10, h: 18, linkX: 8, linkY: 76 },
      { x: 0, y: 108, w: 12, h: 18, linkX: 0, linkY: 96 }
    ];
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1;
    cargoHardpoints.slice(0, cargoPodCount).forEach((hardpoint) => {
      const podWidth = hardpoint.w;
      const podHeight = hardpoint.h;
      ctx.strokeStyle = isMiningHull ? "rgba(199, 161, 79, 0.34)" : "rgba(123, 216, 255, 0.24)";
      ctx.beginPath();
      ctx.moveTo(hardpoint.linkX, hardpoint.linkY);
      ctx.lineTo(hardpoint.x * 0.72, hardpoint.y - podHeight * 0.18);
      ctx.stroke();

      ctx.fillStyle = isMiningHull ? "#3d4146" : "#617484";
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.fillRect(hardpoint.x - podWidth / 2, hardpoint.y, podWidth, podHeight);
      ctx.strokeRect(hardpoint.x - podWidth / 2, hardpoint.y, podWidth, podHeight);

      ctx.fillStyle = isMiningHull ? "#23262b" : "#3f5060";
      ctx.fillRect(hardpoint.x - podWidth / 2 + 2, hardpoint.y + 4, podWidth - 4, podHeight - 8);

      if (isMiningHull) {
        ctx.fillStyle = "#b68a36";
        ctx.fillRect(hardpoint.x - podWidth / 2, hardpoint.y + 1, podWidth, 3);
      }
    });
  }

  if (fuelTankCount > 0) {
    ctx.fillStyle = isMiningHull ? "#37393d" : "#4a596a";
    ctx.fillRect(-32, tailLength + 18, 16, 22 + fuelTankCount * 3);
    ctx.fillRect(16, tailLength + 18, 16, 22 + fuelTankCount * 3);
    ctx.fillRect(-11, tailLength + 24, 22, 14 + fuelTankCount * 2);
    ctx.fillStyle = isMiningHull ? "#d7a642" : "#ffcb77";
    ctx.fillRect(-26, tailLength + 24, 8, 4);
    ctx.fillRect(18, tailLength + 24, 8, 4);
    ctx.fillRect(-4, tailLength + 28, 8, 3);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.strokeRect(-32, tailLength + 18, 16, 22 + fuelTankCount * 3);
    ctx.strokeRect(16, tailLength + 18, 16, 22 + fuelTankCount * 3);
    ctx.strokeRect(-11, tailLength + 24, 22, 14 + fuelTankCount * 2);
  }

  if (upgrades.has("scannerArray")) {
    ctx.strokeStyle = "#7bd8ff";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-28, -38);
    ctx.lineTo(-44, -56);
    ctx.moveTo(28, -38);
    ctx.lineTo(44, -56);
    ctx.moveTo(0, -80);
    ctx.lineTo(0, -96);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(-44, -56, 3.5, 0, Math.PI * 2);
    ctx.arc(44, -56, 3.5, 0, Math.PI * 2);
    ctx.arc(0, -96, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "#7bd8ff";
    ctx.fill();
  }

  if (isExplorerHull) {
    ctx.strokeStyle = "rgba(123, 216, 255, 0.9)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-18, -64);
    ctx.lineTo(-34, -86);
    ctx.moveTo(18, -64);
    ctx.lineTo(34, -86);
    ctx.moveTo(-8, -88);
    ctx.lineTo(-22, -108);
    ctx.moveTo(8, -88);
    ctx.lineTo(22, -108);
    ctx.stroke();
    ctx.fillStyle = "#8df4ff";
    ctx.beginPath();
    ctx.arc(-34, -86, 2.6, 0, Math.PI * 2);
    ctx.arc(34, -86, 2.6, 0, Math.PI * 2);
    ctx.arc(-22, -108, 2.4, 0, Math.PI * 2);
    ctx.arc(22, -108, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  if (upgrades.has("engineTuning")) {
    ctx.fillStyle = "#8392a4";
    ctx.fillRect(-30, tailLength + 2, 12, 16);
    ctx.fillRect(18, tailLength + 2, 12, 16);
    ctx.strokeStyle = "rgba(123, 216, 255, 0.4)";
    ctx.lineWidth = 1;
    ctx.strokeRect(-30, tailLength + 2, 12, 16);
    ctx.strokeRect(18, tailLength + 2, 12, 16);
  }

  if (upgrades.has("afterburner")) {
    ctx.fillStyle = "#4c6073";
    ctx.fillRect(-16, tailLength + 22, 12, 12);
    ctx.fillRect(4, tailLength + 22, 12, 12);
    ctx.strokeStyle = "rgba(255, 203, 119, 0.45)";
    ctx.strokeRect(-16, tailLength + 22, 12, 12);
    ctx.strokeRect(4, tailLength + 22, 12, 12);
  }

  if (upgrades.has("armorPlating")) {
    ctx.fillStyle = "rgba(156, 174, 191, 0.76)";
    ctx.fillRect(-32, -20, 8, 58);
    ctx.fillRect(24, -20, 8, 58);
    ctx.fillRect(-20, -46, 40, 8);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.strokeRect(-32, -20, 8, 58);
    ctx.strokeRect(24, -20, 8, 58);
    ctx.strokeRect(-20, -46, 40, 8);
  }

  if (upgrades.has("coilgunMount")) {
    ctx.fillStyle = "#6d7788";
    ctx.fillRect(-6, -bodyLength - 6, 4, 30);
    ctx.fillRect(2, -bodyLength - 6, 4, 30);
    ctx.strokeStyle = "rgba(123, 216, 255, 0.45)";
    ctx.strokeRect(-6, -bodyLength - 6, 4, 30);
    ctx.strokeRect(2, -bodyLength - 6, 4, 30);
  }

  if (upgrades.has("tractorBeam")) {
    ctx.strokeStyle = "rgba(131, 230, 163, 0.75)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-26, -16);
    ctx.lineTo(-46, 8);
    ctx.moveTo(26, -16);
    ctx.lineTo(46, 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-46, 8, 3.2, 0, Math.PI * 2);
    ctx.arc(46, 8, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = "#83e6a3";
    ctx.fill();
  }

  if (upgrades.has("surveySuite")) {
    ctx.fillStyle = isMiningHull ? "#a9853a" : "#7b68c9";
    ctx.fillRect(-12, -62, 24, 6);
    ctx.fillRect(-7, -76, 14, 8);
  }

  if (miningLanceCount > 0) {
    ctx.fillStyle = isMiningHull ? "#e0b34d" : "#6ab7ff";
    ctx.strokeStyle = isMiningHull ? "rgba(255, 215, 120, 0.85)" : "rgba(123, 216, 255, 0.85)";
    ctx.lineWidth = 1.2;
    const lanceHardpoints = isTierTwoMiningHull
      ? miningLanceCount === 1
        ? [{ x: -30, y: -22 }]
        : miningLanceCount === 2
          ? [{ x: -30, y: -24 }, { x: 30, y: -24 }]
          : [{ x: -34, y: -28 }, { x: 0, y: -24 }, { x: 34, y: -28 }]
      : miningLanceCount === 1
        ? [{ x: -40, y: -26 }]
        : miningLanceCount === 2
          ? [{ x: -40, y: -26 }, { x: 40, y: -26 }]
          : [{ x: -42, y: -30 }, { x: 0, y: -24 }, { x: 42, y: -30 }];
    lanceHardpoints.forEach((hardpoint) => {
      const turretY = hardpoint.y;
      ctx.fillRect(hardpoint.x - 6, turretY - 6, 12, 12);
      ctx.strokeRect(hardpoint.x - 6, turretY - 6, 12, 12);
      ctx.fillRect(hardpoint.x - 3, turretY - 16, 6, 20);
      ctx.beginPath();
      ctx.moveTo(hardpoint.x, turretY - 16);
      ctx.lineTo(hardpoint.x, turretY - 34);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(hardpoint.x - 10, turretY - 8);
      ctx.lineTo(hardpoint.x + 10, turretY - 8);
      ctx.stroke();
    });
  }

  if (upgrades.has("extractionRig")) {
    ctx.fillStyle = isMiningHull ? "#494b4f" : "#7f8d9d";
    ctx.fillRect(-9, tailLength + 18, 18, 20);
    ctx.fillRect(-50, 18, 10, 28);
    ctx.fillRect(40, 18, 10, 28);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.strokeRect(-9, tailLength + 18, 18, 20);
    ctx.strokeRect(-50, 18, 10, 28);
    ctx.strokeRect(40, 18, 10, 28);
  }

  if (upgrades.has("autoExtractor")) {
    ctx.fillStyle = isMiningHull ? "#3e4347" : "#6f8292";
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1;
    ctx.fillRect(-18, -96, 36, 10);
    ctx.strokeRect(-18, -96, 36, 10);
    ctx.fillRect(-34, -62, 8, 24);
    ctx.fillRect(26, -62, 8, 24);
    ctx.strokeRect(-34, -62, 8, 24);
    ctx.strokeRect(26, -62, 8, 24);
    ctx.strokeStyle = isMiningHull ? "rgba(255, 203, 119, 0.65)" : "rgba(123, 216, 255, 0.7)";
    ctx.beginPath();
    ctx.moveTo(-30, -38);
    ctx.lineTo(-8, -88);
    ctx.moveTo(30, -38);
    ctx.lineTo(8, -88);
    ctx.moveTo(0, -86);
    ctx.lineTo(0, -106);
    ctx.stroke();
  }

  if (isMiningHull) {
    ctx.fillStyle = "#2c2d31";
    ctx.fillRect(-58, -8, 12, 40);
    ctx.fillRect(46, -8, 12, 40);
    ctx.fillRect(-48, 40, 10, 22);
    ctx.fillRect(38, 40, 10, 22);
    ctx.fillStyle = "#c0973f";
    ctx.fillRect(-56, -6, 12, 3);
    ctx.fillRect(46, -6, 12, 3);
    ctx.fillRect(-46, 42, 10, 3);
    ctx.fillRect(36, 42, 10, 3);
  }

  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -bodyLength + 14);
  ctx.lineTo(0, tailLength + 30);
  ctx.stroke();

  if (keys.has("KeyW") && !state.dockedStationId && state.player.fuel > 0) {
    ctx.shadowBlur = 18;
    ctx.shadowColor = "rgba(123, 216, 255, 0.38)";
    ctx.beginPath();
    ctx.moveTo(-8, tailLength + 26);
    ctx.lineTo(0, tailLength + 52 + Math.random() * 10);
    ctx.lineTo(8, tailLength + 26);
    ctx.closePath();
    ctx.fillStyle = "rgba(255, 143, 143, 0.9)";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-28, tailLength + 8);
    ctx.lineTo(-28, tailLength + 26 + Math.random() * 8);
    ctx.lineTo(-22, tailLength + 8);
    ctx.moveTo(28, tailLength + 8);
    ctx.lineTo(28, tailLength + 26 + Math.random() * 8);
    ctx.lineTo(22, tailLength + 8);
    ctx.fillStyle = upgrades.has("afterburner")
      ? "rgba(255, 203, 119, 0.96)"
      : upgrades.has("engineTuning")
        ? "rgba(123, 216, 255, 0.98)"
        : "rgba(123, 216, 255, 0.8)";
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  ctx.restore();
}

function drawHints() {
  const activeNode = state.resourceNodes.find((node) => node.id === (state.miningTargetId || state.activeResourceId));
  const activeLoot = state.lootDrops
    .map((drop) => ({ drop, dist: distance(state.player, drop) }))
    .sort((a, b) => a.dist - b.dist)[0];

  if (activeNode) {
    const screen = worldToScreen(activeNode.x, activeNode.y);
    ctx.strokeStyle = "rgba(255, 203, 119, 0.5)";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(canvas.clientWidth / 2, canvas.clientHeight / 2);
    ctx.lineTo(screen.x, screen.y);
    ctx.stroke();
    ctx.setLineDash([]);

    if (state.orbitTargetId === activeNode.id) {
      ctx.beginPath();
      ctx.strokeStyle = "rgba(123, 216, 255, 0.4)";
      ctx.lineWidth = 1;
      ctx.arc(screen.x, screen.y, ORBIT_RANGE, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  if (activeLoot && activeLoot.dist <= 220) {
    const screen = worldToScreen(activeLoot.drop.x, activeLoot.drop.y);
    ctx.beginPath();
    ctx.strokeStyle = "rgba(123, 216, 255, 0.35)";
    ctx.setLineDash([4, 6]);
    ctx.moveTo(canvas.clientWidth / 2, canvas.clientHeight / 2);
    ctx.lineTo(screen.x, screen.y);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawMiningLaser(time) {
  const activeNode = state.resourceNodes.find((node) => node.id === state.miningTargetId);
  const persistentLaser = state.player.upgrades.includes("scannerArray") && activeNode;
  if (!activeNode || (!state.isMiningActive && !persistentLaser)) {
    return;
  }

  const screen = worldToScreen(activeNode.x, activeNode.y);
  const lanceCount = Math.max(1, getUpgradeInstallCount("miningLance"));
  const hardpoints = lanceCount === 1
    ? [{ lateral: -40, forward: -26 }]
    : lanceCount === 2
      ? [{ lateral: -40, forward: -26 }, { lateral: 40, forward: -26 }]
      : [{ lateral: -42, forward: -30 }, { lateral: 0, forward: -24 }, { lateral: 42, forward: -30 }];
  const beamPulse = (state.isMiningActive ? 0.65 : 0.35) + Math.sin(time * 0.04) * 0.18;
  const forward = { x: Math.cos(state.player.angle), y: Math.sin(state.player.angle) };
  const lateral = { x: -Math.sin(state.player.angle), y: Math.cos(state.player.angle) };

  ctx.save();
  ctx.shadowBlur = state.isMiningActive ? 14 : 8;
  ctx.shadowColor = "rgba(123, 216, 255, 0.6)";
  hardpoints.forEach((hardpoint) => {
    const originWorld = {
      x: state.player.x + forward.x * hardpoint.forward + lateral.x * hardpoint.lateral,
      y: state.player.y + forward.y * hardpoint.forward + lateral.y * hardpoint.lateral
    };
    const originScreen = worldToScreen(originWorld.x, originWorld.y);
    const gradient = ctx.createLinearGradient(
      originScreen.x,
      originScreen.y,
      screen.x,
      screen.y
    );
    gradient.addColorStop(0, `rgba(123, 216, 255, ${beamPulse})`);
    gradient.addColorStop(0.55, state.isMiningActive ? "rgba(255, 255, 255, 0.85)" : "rgba(180, 225, 255, 0.45)");
    gradient.addColorStop(1, state.isMiningActive ? "rgba(255, 203, 119, 0.95)" : "rgba(123, 216, 255, 0.5)");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = state.isMiningActive ? 2.6 : 1.4;
    ctx.beginPath();
    ctx.moveTo(originScreen.x, originScreen.y);
    ctx.lineTo(screen.x, screen.y);
    ctx.stroke();
  });

  ctx.fillStyle = state.isMiningActive ? "rgba(255, 255, 255, 0.7)" : "rgba(123, 216, 255, 0.35)";
  ctx.beginPath();
  ctx.arc(screen.x, screen.y, (state.isMiningActive ? 4 : 2.6) + Math.sin(time * 0.06) * 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawScannerBeam(time) {
  const targetNode = state.resourceNodes.find((node) => node.id === state.currentSurveyNodeId);
  if (!targetNode || !state.isScanning || state.dockedStationId) {
    return;
  }

  const screen = worldToScreen(targetNode.x, targetNode.y);
  const forward = { x: Math.cos(state.player.angle), y: Math.sin(state.player.angle) };
  const lateral = { x: -Math.sin(state.player.angle), y: Math.cos(state.player.angle) };
  const scanStrength = getScanStrength(targetNode);
  const beamHardpoints = [
    { lateral: 0, forward: -54, alpha: 0.85 },
    { lateral: -18, forward: -34, alpha: 0.55 },
    { lateral: 18, forward: -34, alpha: 0.55 }
  ];

  ctx.save();
  ctx.setLineDash([10, 10]);
  ctx.lineDashOffset = -(time * 0.18);
  ctx.lineCap = "round";
  ctx.shadowBlur = 12;
  ctx.shadowColor = "rgba(123, 216, 255, 0.32)";

  beamHardpoints.forEach((hardpoint, index) => {
    const originWorld = {
      x: state.player.x + forward.x * hardpoint.forward + lateral.x * hardpoint.lateral,
      y: state.player.y + forward.y * hardpoint.forward + lateral.y * hardpoint.lateral
    };
    const originScreen = worldToScreen(originWorld.x, originWorld.y);
    const targetBlendX = screen.x + (index === 0 ? 0 : (index === 1 ? -12 : 12));
    const targetBlendY = screen.y - 4;

    ctx.strokeStyle = `rgba(123, 216, 255, ${hardpoint.alpha})`;
    ctx.lineWidth = index === 0 ? 2.6 : 1.4;
    ctx.beginPath();
    ctx.moveTo(originScreen.x, originScreen.y);
    ctx.lineTo(targetBlendX, targetBlendY);
    ctx.stroke();
  });

  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(123, 216, 255, 0.22)";
  ctx.beginPath();
  ctx.arc(screen.x, screen.y, 16 + Math.sin(time * 0.05) * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#7bd8ff";
  ctx.font = '600 12px "Rajdhani", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`${Math.round(scanStrength * 100)}% scan`, screen.x, screen.y - 22);
  ctx.restore();
}

function drawScene(time) {
  drawBackground(time);
  drawScannerRing();
  drawStations();
  drawNpcShips();
  drawAlliedShips();
  drawLootDrops();
  drawResources(time);
  drawPirates();
  drawProjectiles();
  drawHints();
  drawScannerBeam(time);
  drawMiningLaser(time);
  drawShip();
}

function createMiniButton(label, handler, disabled) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "mini-button";
  button.textContent = label;
  button.disabled = disabled;
  button.addEventListener("click", handler);
  return button;
}

function renderMarket() {
  const station = getDockedStation();
  ui.marketTable.innerHTML = "";

  Object.keys(GOODS).forEach((goodId) => {
    const row = document.createElement("div");
    row.className = "table-row";

    const copy = document.createElement("div");
    copy.className = "table-copy";
    const name = document.createElement("strong");
    name.textContent = GOODS[goodId].name;
    const detail = document.createElement("span");
    const priceText = station ? `${marketPrice(station, goodId)} cr` : "Dock to trade";
    detail.textContent = `${state.player.inventory[goodId]} in hold | ${priceText}`;
    copy.append(name, detail);

    const actions = document.createElement("div");
    actions.className = "table-actions";
    actions.append(
      createMiniButton(
        "Buy",
        () => trade(goodId, "buy"),
        !station || cargoUsed() >= state.player.cargoCapacity || state.player.credits < (station ? marketPrice(station, goodId) : Number.MAX_SAFE_INTEGER)
      ),
      createMiniButton(
        "Buy Max",
        () => buyMax(goodId),
        !station || getCargoSpaceLeft() <= 0 || state.player.credits < (station ? marketPrice(station, goodId) : Number.MAX_SAFE_INTEGER)
      ),
      createMiniButton("Sell", () => trade(goodId, "sell"), !station || state.player.inventory[goodId] <= 0)
    );

    row.append(copy, actions);
    ui.marketTable.append(row);
  });
}

function renderRefinery() {
  const station = getDockedStation();
  ui.refineryTable.innerHTML = "";

  REFINERY_RECIPES.forEach((recipe) => {
    const row = document.createElement("div");
    row.className = "table-row";

    const copy = document.createElement("div");
    copy.className = "table-copy";
    const name = document.createElement("strong");
    name.textContent = `${GOODS[recipe.outputGoodId].name}`;
    const detail = document.createElement("span");
    const availableInputs = state.player.inventory[recipe.inputGoodId] || 0;
    detail.textContent = `${recipe.inputUnits} ${GOODS[recipe.inputGoodId].name} -> ${recipe.outputUnits} ${GOODS[recipe.outputGoodId].name} | Fee ${recipe.fee} cr | Raw ${availableInputs}`;
    copy.append(name, detail);

    const actions = document.createElement("div");
    actions.className = "table-actions";
    const maxByInput = Math.floor(availableInputs / recipe.inputUnits);
    const maxByCredits = Math.floor(state.player.credits / recipe.fee);
    const canRefine = Boolean(station && maxByInput > 0 && maxByCredits > 0);
    actions.append(
      createMiniButton("Refine", () => refineMaterial(recipe.id, false), !canRefine),
      createMiniButton("Refine All", () => refineMaterial(recipe.id, true), !canRefine)
    );

    row.append(copy, actions);
    ui.refineryTable.append(row);
  });
}

function renderUpgrades() {
  const station = getDockedStation();
  ui.upgradeTable.innerHTML = "";

  if (station) {
    const stocked = document.createElement("div");
    stocked.className = "table-row";
    const stockedCopy = document.createElement("div");
    stockedCopy.className = "table-copy";
    const stockedTitle = document.createElement("strong");
    stockedTitle.textContent = `${station.name} Stock`;
    const stockedDetail = document.createElement("span");
    stockedDetail.textContent = station.upgrades.map((upgradeId) => UPGRADE_DEFS[upgradeId].name).join(" | ");
    stockedCopy.append(stockedTitle, stockedDetail);
    stocked.append(stockedCopy);
    ui.upgradeTable.append(stocked);
  }

  UPGRADE_ORDER.forEach((upgradeId) => {
    const upgrade = UPGRADE_DEFS[upgradeId];
    const row = document.createElement("div");
    row.className = "table-row";

    const copy = document.createElement("div");
    copy.className = "table-copy";
    const name = document.createElement("strong");
    const installCount = getUpgradeInstallCount(upgradeId);
    const installLimit = upgrade.installLimit || 1;
    const installCost = getUpgradeCost(upgradeId);
    const fleetTier = getFleetTier();
    name.textContent = installLimit > 1 ? `${upgrade.name} ${installCount ? `x${installCount}` : ""}`.trim() : upgrade.name;
    const detail = document.createElement("span");

    if ((upgrade.minFleetTier || 1) > fleetTier) {
      detail.textContent = `${upgrade.category} | Tier ${upgrade.minFleetTier} required | ${upgrade.description}`;
    } else if (!getUpgradeShipCompatibility(upgrade)) {
      detail.textContent = `${upgrade.category} | ${getUpgradeShipRequirementText(upgrade)} required | ${upgrade.description}`;
    } else if (installCount > 0 && installCount >= installLimit) {
      detail.textContent = `${upgrade.category} | Maxed ${installCount}/${installLimit} | ${upgrade.description}`;
    } else if (installCount > 0 && installLimit > 1 && station && station.upgrades.includes(upgradeId)) {
      detail.textContent = `${upgrade.category} | ${installCount}/${installLimit} installed | ${installCost} cr next | ${upgrade.description}`;
    } else if (installCount > 0 && installLimit === 1) {
      detail.textContent = `${upgrade.category} | Installed | ${upgrade.description}`;
    } else if (station && station.upgrades.includes(upgradeId)) {
      detail.textContent = `${upgrade.category} | ${installCost} cr | ${upgrade.description}`;
    } else {
      detail.textContent = `${upgrade.category} | Unavailable here | ${upgrade.description}`;
    }

    copy.append(name, detail);

    const isInstalled = installCount > 0 && installLimit === 1;
    const isMaxed = installCount >= installLimit;
    const availableHere = Boolean(station && station.upgrades.includes(upgradeId));
    const buyButton = createMiniButton(
      "Install",
      () => buyUpgrade(upgradeId),
      !station || !availableHere || isMaxed || state.player.credits < installCost || (upgrade.minFleetTier || 1) > fleetTier || !getUpgradeShipCompatibility(upgrade)
    );

    if (!station) {
      buyButton.textContent = "Dock";
    } else if (isMaxed) {
      buyButton.textContent = "Maxed";
    } else if (isInstalled) {
      buyButton.textContent = "Installed";
    } else if (!availableHere) {
      buyButton.textContent = "Elsewhere";
    } else if ((upgrade.minFleetTier || 1) > fleetTier) {
      buyButton.textContent = `Tier ${upgrade.minFleetTier}`;
    } else if (!getUpgradeShipCompatibility(upgrade)) {
      buyButton.textContent = getUpgradeShipRequirementText(upgrade);
    }

    row.append(copy, buyButton);
    ui.upgradeTable.append(row);
  });
}

function renderRoutes() {
  ui.routeList.innerHTML = "";
  const dockedStation = getDockedStation();

  STATIONS.forEach((station) => {
    const row = document.createElement("div");
    row.className = "route-item";
    row.style.cursor = "pointer";
    row.addEventListener("click", () => {
      if (dockedStation && dockedStation.id !== station.id) {
        engageTradeRoute(station.id);
        runTradeRouteDocking(dockedStation);
        return;
      }

      if (state.tradeRoute.active && state.tradeRoute.nextStationId === station.id) {
        clearTradeRoute();
      }
      setAutopilotToStation(station.id);
    });

    const copy = document.createElement("div");
    copy.className = "route-copy";
    const name = document.createElement("strong");
    name.textContent = station.name;
    const detail = document.createElement("span");
    const dist = Math.round(distance(state.player, station));
    detail.textContent = `${dist} u away | Fuel ${station.fuelPrice} cr`;
    copy.append(name, detail);

    const bestGood = Object.keys(GOODS).sort((a, b) => marketPrice(station, b) - marketPrice(station, a))[0];
    const note = document.createElement("span");
    note.textContent = state.tradeRoute.active && state.tradeRoute.nextStationId === station.id
      ? `Auto route active | Loading ${GOODS[state.tradeRoute.buyGoodId].name}`
      : state.autopilot.stationId === station.id
        ? "Autopilot engaged"
        : dockedStation && dockedStation.id !== station.id
          ? `Click to auto-run route | ${GOODS[bestGood].name}`
          : `Strong demand: ${GOODS[bestGood].name}`;
    copy.append(note);

    row.append(copy);
    ui.routeList.append(row);
  });
}

function renderLog() {
  ui.logList.innerHTML = "";
  state.log.forEach((entry) => {
    const row = document.createElement("div");
    row.className = "log-entry";
    const text = document.createElement("strong");
    text.textContent = entry.message;
    const time = document.createElement("span");
    time.textContent = entry.time;
    row.append(text, time);
    ui.logList.append(row);
  });
}

function renderUI() {
  const player = state.player;
  const dockedStation = getDockedStation();
  const nearest = getNearestStation();
  const activeNode = state.resourceNodes.find((node) => node.id === (state.miningTargetId || state.activeResourceId));
  const nearestLoot = state.lootDrops
    .map((drop) => ({ drop, dist: distance(player, drop) }))
    .filter((entry) => entry.dist <= 180)
    .sort((a, b) => a.dist - b.dist)[0];
  const speed = Math.hypot(player.vx, player.vy);
  const throttlePercent = Math.round(player.throttle * 100);
  const orbitTarget = state.resourceNodes.find((node) => node.id === state.orbitTargetId);
  const surveyNode = state.resourceNodes.find((node) => node.id === state.currentSurveyNodeId);
  const autopilotStation = state.autopilot.active && state.autopilot.targetType === "station"
    ? getStationById(state.autopilot.targetId)
    : null;
  const autopilotResource = state.autopilot.active && state.autopilot.targetType === "resource"
    ? state.resourceNodes.find((node) => node.id === state.autopilot.targetId)
    : null;
  const autopilotLabel = autopilotStation
    ? autopilotStation.name
    : autopilotResource
      ? GOODS[autopilotResource.goodId].name
      : "Manual";
  const fleetTier = getFleetTier();
  const tradeRouteLabel = state.tradeRoute.active && state.tradeRoute.stationAId && state.tradeRoute.stationBId
    ? `${getStationById(state.tradeRoute.stationAId).name} <-> ${getStationById(state.tradeRoute.stationBId).name}`
    : "Manual operations";
  const contractorIncome = getContractorCycleIncome();
  const crewRoleProfile = getCrewRoleProfile();
  const activePeers = getActivePeers();
  const coopBonusPercent = Math.round((getCoopBonusMultiplier() - 1) * 100);
  const nextContractor = state.contractors
    .map((contractor) => ({ contractor, remaining: Math.max(0, contractor.cycleTime - contractor.progress) }))
    .sort((a, b) => a.remaining - b.remaining)[0];

  ui.creditsValue.textContent = `${Math.round(player.credits)} cr`;
  ui.fuelValue.textContent = `${Math.round(player.fuel)} / ${player.fuelCapacity}`;
  ui.cargoValue.textContent = `${cargoUsed()} / ${player.cargoCapacity}`;
  ui.flightModeValue.textContent = state.rescue.active ? "Tow Inbound" : dockedStation ? "Docked" : "In Flight";
  ui.hudCreditsValue.textContent = `${Math.round(player.credits)} cr`;
  ui.terminalCreditsValue.textContent = `${Math.round(player.credits)} cr`;
  ui.marketCreditsValue.textContent = `${Math.round(player.credits)} cr`;
  ui.hudFuelTopValue.textContent = `${Math.round(player.fuel)} / ${player.fuelCapacity}`;
  ui.hudCargoTopValue.textContent = `${cargoUsed()} / ${player.cargoCapacity}`;
  ui.hudStatusValue.textContent = state.rescue.active ? "Tow Inbound" : dockedStation ? "Docked" : state.tradeRoute.active ? "Trade Loop" : "Manual";
  ui.hudTradeRouteValue.textContent = state.tradeRoute.active
    ? `${tradeRouteLabel} | ${GOODS[state.tradeRoute.buyGoodId].name}`
    : "Manual operations";
  ui.sectorValue.textContent = "Kepler Verge";
  ui.nearestStationValue.textContent = `${nearest.station.name} (${Math.round(nearest.distance)} u)`;
  ui.velocityValue.textContent = `${speed.toFixed(1)} u/s`;
  ui.throttleValue.textContent = `${throttlePercent}%`;
  ui.throttleFill.style.width = `${throttlePercent}%`;
  ui.throttleHudValue.textContent = `${throttlePercent}%`;
  ui.scannerValue.textContent = `${Math.round(player.scannerRange)} u`;
  ui.zoomValue.textContent = `${Math.round(player.zoom * 100)}%`;
  ui.miningValue.textContent = state.isScanning
    ? `Scan ${Math.round((state.surveyProgress / getSurveyDuration()) * 100)}%`
    : state.miningProgress > 0
      ? `${Math.round((state.miningProgress / state.miningDuration) * 100)}%`
      : surveyNode
        ? `${Math.round(getScanStrength(surveyNode) * 100)}% lock`
        : "Idle";
  ui.orbitValue.textContent = orbitTarget ? "Assist engaged" : "Manual";
  ui.currentStationValue.textContent = dockedStation ? dockedStation.name : "Open sector";
  ui.terminalTitle.textContent = dockedStation ? dockedStation.name : "Remote Link Unavailable";
  ui.stationOverlay.hidden = !dockedStation || !state.stationTerminalOpen;
  ui.hullFill.style.width = `${(player.hull / player.maxHull) * 100}%`;
  ui.hullValue.textContent = `${Math.round(player.hull)} / ${player.maxHull}`;
  ui.dockHintValue.textContent = dockedStation
    ? state.stationTerminalOpen
      ? "Terminal open. Press E to undock."
      : `Docked at ${dockedStation.name}`
    : state.rescue.active
      ? `Tow engaged to ${getStationById(state.rescue.stationId).name}`
      : canDock(nearest.station)
        ? `Dock ready at ${nearest.station.name}`
        : "Approach slowly to dock";
  ui.resourceHintValue.textContent = activeNode
    ? `${GOODS[activeNode.goodId].name} x${activeNode.quantity} | ${hasMiningAccessForGood(activeNode.goodId) ? (player.upgrades.includes("autoExtractor") ? "Auto mine" : "Context mine") : UPGRADE_DEFS[getRequiredUpgradeForGood(activeNode.goodId)].name} | F scan`
    : surveyNode
      ? `Hold F to scan ${getSurveyLabel(surveyNode)} | ${Math.round(player.scannerRange * SURVEY_SCAN_RANGE_FACTOR)} u`
      : nearestLoot
        ? `Pirate loot nearby | Auto scoop (${Math.round(player.scoopRange)} u)`
        : state.pirates.some((pirate) => distance(player, pirate) < 420)
          ? `Pirate contact | PDS-${player.pdsMode || "OFF"}`
          : "No signal locked";
  ui.hudMiningRangeValue.textContent = `${Math.round(player.miningRange)} u`;
  ui.hudMiningYieldValue.textContent = `Yield ${player.miningYield} / cycle | Max ${player.miningMaxSpeed.toFixed(1)} u/s`;
  ui.hudHoldValue.textContent = `${cargoUsed()} / ${player.cargoCapacity}`;
  ui.hudCargoManifestValue.textContent = getCargoManifestText();
  ui.hudResourceValue.textContent = activeNode
    ? GOODS[activeNode.goodId].name
    : surveyNode
      ? getSurveyLabel(surveyNode)
      : nearestLoot
        ? "Loot cache"
        : "No lock";
  ui.hudResourceDetailValue.textContent = activeNode
    ? `${activeNode.quantity} units | ${activeNode.giant ? "Capital rock" : "Field node"} | F scan | ${hasMiningAccessForGood(activeNode.goodId) ? `Mine ${Math.round(player.miningRange)} u` : `Need ${UPGRADE_DEFS[getRequiredUpgradeForGood(activeNode.goodId)].name}`}`
    : surveyNode
      ? `${getSurveyLabel(surveyNode)} | ${Math.round(getScanStrength(surveyNode) * 100)}% scan integrity`
      : nearestLoot
        ? `Auto scoop ${Math.round(player.scoopRange)} u`
        : "No field data";
  ui.hudAutopilotValue.textContent = autopilotLabel;
  ui.hudAutopilotDetailValue.textContent = autopilotStation
    ? `${Math.round(distance(player, autopilotStation))} u | Click another station to reroute`
    : autopilotResource
      ? `${Math.round(distance(player, autopilotResource))} u | ${state.autopilot.command === "mine" ? "Mining approach" : state.autopilot.command === "orbit" ? "Orbit insertion" : "Travel command"}`
      : state.tradeRoute.active
        ? `${tradeRouteLabel} | Auto hauling`
        : "Click a station to route";
  ui.serviceHint.textContent = dockedStation
    ? `Fuel ${dockedStation.fuelPrice} cr/unit | Repairs ${dockedStation.repairPrice} cr/% | Refinery online`
    : player.fuel <= 0 || player.hull <= 0
      ? "Stranded craft detected. Press G or Call Tow for recovery."
      : `Open sector. ${state.pirates.length} pirate contacts and ${state.npcShips.length} civilian transits active.`;
  ui.refineryHint.textContent = dockedStation
    ? "Refine raw ore, gold, and iridium into denser cargo for better margins."
    : "Dock at a station to start refinery jobs.";
  ui.orbitHint.textContent = orbitTarget
    ? `Orbiting ${GOODS[orbitTarget.goodId].name}. Press R again to return to manual flight.`
    : autopilotStation
      ? `Autopilot running to ${autopilotStation.name}. Manual thrust input will override it.`
      : autopilotResource
        ? `Autopilot running to ${GOODS[autopilotResource.goodId].name}. Right-click resources for orbit and mining commands.`
        : `Press R for orbit assist. Hold F to scan signatures. PDS-${player.pdsMode || "OFF"} is ${player.pdsMode ? "active" : "standing by"}, ${player.upgrades.includes("autoExtractor") ? "auto-mining is armed, " : ""}and loot scoops automatically on pass.`;
  ui.pdsMode1Button.classList.toggle("is-active", player.pdsMode === 1);
  ui.pdsMode2Button.classList.toggle("is-active", player.pdsMode === 2);
  ui.pdsMode3Button.classList.toggle("is-active", player.pdsMode === 3);
  ui.tutorialBody.hidden = state.tutorialCollapsed;
  ui.marketSection.hidden = state.marketCollapsed;
  ui.upgradeSection.hidden = state.upgradesCollapsed;
  ui.tutorialToggle.textContent = state.tutorialCollapsed ? "Show" : "Hide";
  ui.marketToggle.textContent = state.marketCollapsed ? "Expand" : "Collapse";
  ui.upgradeToggle.textContent = state.upgradesCollapsed ? "Expand" : "Collapse";
  ui.tutorialHint.textContent = activeNode
    ? `Locked ${GOODS[activeNode.goodId].name}. Hold F to scan it for telemetry income. ${hasMiningAccessForGood(activeNode.goodId) ? `Mining works within ${Math.round(player.miningRange)} u, under ${player.miningMaxSpeed.toFixed(1)} u/s, and the rig pulls ${player.miningYield} unit${player.miningYield > 1 ? "s" : ""} per cycle${player.upgrades.includes("autoExtractor") ? " with auto-start engaged." : "."}` : `Install ${UPGRADE_DEFS[getRequiredUpgradeForGood(activeNode.goodId)].name} to extract it after scanning.`}`
    : surveyNode
      ? `Survey lock on ${getSurveyLabel(surveyNode)}. Hold F inside scanner range to complete the scan and sell the telemetry package.`
      : player.fuel <= 0 || player.hull <= 0
        ? "Emergency tow will haul you to the nearest station, patch the hull, and bill a recovery fee."
        : "Hold F to actively scan nearby resources and anomalies for credits. Mining now runs through orbit, context commands, or auto-extractor rigs.";
  ui.contractorRosterLabel.textContent = crewRoleProfile.rosterLabel;
  ui.contractorIncomeLabel.textContent = state.starterShipId === "combat" ? "Bounty Income" : state.starterShipId === "explorer" ? "Survey Income" : "Idle Income";
  ui.contractorCopy.textContent = crewRoleProfile.description;
  ui.contractorCountValue.textContent = `${state.contractors.length} / ${getContractorMaxCount()}`;
  ui.contractorIncomeValue.textContent = `${contractorIncome} cr / cycle`;
  ui.contractorStatusValue.textContent = state.contractors.length
    ? `${crewRoleProfile.rosterLabel} active at ${state.contractors.map((contractor) => contractor.stationName).join(", ")}.${nextContractor ? ` Next cycle in ${Math.ceil(nextContractor.remaining)}s.` : ""}`
    : dockedStation
      ? `${crewRoleProfile.description} Hire at ${dockedStation.name} for ${getContractorHireCost()} cr.`
      : `Dock at a station to hire your first ${crewRoleProfile.roleLabel.toLowerCase()} crew.`;
  ui.fleetTierValue.textContent = `Tier ${fleetTier}`;
  ui.contractorCapValue.textContent = `${getContractorMaxCount()}`;
  ui.hullLicenseValue.textContent = fleetTier >= 3
    ? "Licenses: Prospect, Refinery Barge, Command Carrier."
    : fleetTier === 2
      ? "Licenses: Prospect hulls, Refinery Barge."
      : "Licenses: Prospect hulls.";
  ui.nextUnlockValue.textContent = fleetTier >= 3
    ? "Tier 3 reached. Advanced ops unlocked: Command Core and wider contractor command."
    : fleetTier === 2
      ? "Next unlock: Tier 3 Command Carrier program and Command Core."
      : "Next unlock: Tier 2 Refinery Barge program, Cargo Spine, and Deep Core Lance.";
  ui.multiplayerStatusValue.textContent = state.multiplayer.connectionError ? "Link Lost" : state.multiplayer.roomId ? "Linked" : state.multiplayer.enabled ? "Standby" : "Offline";
  ui.multiplayerRoomValue.textContent = state.multiplayer.roomId || "Solo";
  ui.wingmateCountValue.textContent = `${activePeers.length}`;
  ui.coopBonusValue.textContent = `${coopBonusPercent}%`;
  ui.multiplayerModeValue.textContent = state.multiplayer.enabled ? "Local Co-op" : "Static Only";
  ui.multiplayerHint.textContent = state.multiplayer.status;
  if (state.multiplayer.roomId) {
    ui.roomIdInput.value = state.multiplayer.roomId;
  }

  ui.dockButton.textContent = dockedStation ? "Undock" : "Dock";
  ui.terminalToggleButton.hidden = !dockedStation;
  ui.terminalToggleButton.textContent = state.stationTerminalOpen ? "Close Terminal" : "Open Terminal";
  ui.terminalCloseButton.textContent = "Close Terminal";
  ui.refuelButton.disabled = !dockedStation;
  ui.repairButton.disabled = !dockedStation;
  ui.hireMinerButton.disabled = !dockedStation || state.contractors.length >= getContractorMaxCount() || player.credits < getContractorHireCost();
  ui.hireMinerButton.textContent = state.contractors.length >= getContractorMaxCount() ? "Roster Full" : `${crewRoleProfile.hireLabel} (${getContractorHireCost()} cr)`;
  ui.rescueButton.disabled = dockedStation || state.rescue.active || (player.fuel > 0 && player.hull > 0);
  ui.sellAllButton.disabled = !dockedStation || cargoUsed() === 0;
  ui.autopilotToggleButton.textContent = state.autopilot.active ? "Cancel AP" : "Autopilot";
  ui.orbitButton.textContent = orbitTarget ? "Stop Orbit" : "Orbit Target";
  ui.createRoomButton.disabled = !state.multiplayer.enabled || Boolean(state.multiplayer.roomId);
  ui.joinRoomButton.disabled = !state.multiplayer.enabled || Boolean(state.multiplayer.roomId);
  ui.leaveRoomButton.disabled = !state.multiplayer.roomId;

  if (state.uiDirty) {
    renderRefinery();
    renderMarket();
    renderUpgrades();
    renderRoutes();
    renderLog();
    state.uiDirty = false;
  }
}

function tick(time) {
  const dt = Math.min((time - lastFrame) / 1000, 0.033);
  lastFrame = time;
  state.multiplayer.syncTimer += dt;

  updatePhysics(dt);
  updateResourceLock(dt);
  updateSurveying(dt);
  updateMining(dt);
  updateContractors(dt);
  updateNpcShips(dt);
  updatePirates(dt);
  updatePds();
  updateProjectiles(dt);
  updateLoot(dt);
  void syncMultiplayer();
  syncMiningLoop();
  renderUI();
  drawScene(time);

  requestAnimationFrame(tick);
}

window.addEventListener("keydown", (event) => {
  if (!state.starterShipId) {
    return;
  }

  unlockMusicPlayback();

  if (["KeyW", "KeyA", "KeyS", "KeyD", "Space", "KeyE", "KeyF", "KeyR", "Digit1", "Digit2", "Digit3", "KeyG", "KeyZ", "KeyX", "ArrowUp", "ArrowDown"].includes(event.code)) {
    event.preventDefault();
  }

  if (event.repeat) {
    return;
  }

  keys.add(event.code);

  if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "Space"].includes(event.code)) {
    cancelAutopilot("Autopilot disengaged. Manual control restored.");
  }

  if (event.code === "Escape" && state.stationTerminalOpen) {
    closeStationTerminal();
    return;
  }

  if (event.code === "KeyE") {
    toggleDocking();
  }

  if (event.code === "KeyF") {
    startMining();
  }

  if (event.code === "KeyR") {
    toggleOrbit();
  }

  if (event.code === "Digit1") {
    setPdsMode(1);
  }

  if (event.code === "Digit2") {
    setPdsMode(2);
  }

  if (event.code === "Digit3") {
    setPdsMode(3);
  }

  if (event.code === "KeyG") {
    requestRescue();
  }

  if (event.code === "ArrowUp") {
    setThrottle(0.1);
  }

  if (event.code === "ArrowDown") {
    setThrottle(-0.1);
  }

  if (event.code === "KeyZ") {
    setZoom(0.1);
  }

  if (event.code === "KeyX") {
    setZoom(-0.1);
  }
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.code);
});

window.addEventListener("resize", () => {
  hideResourceContextMenu();
  resizeCanvas();
});
window.addEventListener("click", (event) => {
  if (!state.contextMenu.visible) {
    return;
  }

  if (!ui.resourceContextMenu.contains(event.target)) {
    hideResourceContextMenu();
  }
});
ui.dockButton.addEventListener("click", toggleDocking);
ui.terminalToggleButton.addEventListener("click", toggleStationTerminal);
ui.terminalCloseButton.addEventListener("click", closeStationTerminal);
ui.refuelButton.addEventListener("click", buyFuel);
ui.repairButton.addEventListener("click", repairHull);
ui.hireMinerButton.addEventListener("click", hireContractor);
ui.rescueButton.addEventListener("click", requestRescue);
ui.musicToggleButton.addEventListener("click", toggleMusic);
ui.musicNextButton.addEventListener("click", nextMusicTrack);
ui.musicVolumeSlider.addEventListener("input", (event) => setMusicVolume(Number(event.target.value)));
ui.sfxVolumeSlider.addEventListener("input", (event) => setSfxVolume(Number(event.target.value)));
ui.createRoomButton.addEventListener("click", () => {
  unlockMusicPlayback();
  void createMultiplayerRoom();
});
ui.joinRoomButton.addEventListener("click", () => {
  unlockMusicPlayback();
  void joinMultiplayerRoom();
});
ui.leaveRoomButton.addEventListener("click", () => {
  void leaveMultiplayerRoom();
});
ui.playerNameInput.addEventListener("input", () => {
  state.multiplayer.playerName = getPlayerName();
  markUiDirty();
});
ui.roomIdInput.addEventListener("change", () => {
  ui.roomIdInput.value = normalizeRoomCode(ui.roomIdInput.value);
});
ui.sellAllButton.addEventListener("click", sellAllCargo);
ui.marketToggle.addEventListener("click", () => togglePanel("market"));
ui.upgradeToggle.addEventListener("click", () => togglePanel("upgrades"));
ui.autopilotToggleButton.addEventListener("click", toggleAutopilot);
ui.orbitButton.addEventListener("click", toggleOrbit);
ui.resourceTravelButton.addEventListener("click", () => {
  if (state.contextMenu.resourceId) {
    setAutopilotToResource(state.contextMenu.resourceId, "travel", ORBIT_RANGE_PRESETS.standard);
  }
  hideResourceContextMenu();
});
ui.resourceOrbitTightButton.addEventListener("click", () => {
  if (state.contextMenu.resourceId) {
    setAutopilotToResource(state.contextMenu.resourceId, "orbit", ORBIT_RANGE_PRESETS.tight);
  }
  hideResourceContextMenu();
});
ui.resourceOrbitStandardButton.addEventListener("click", () => {
  if (state.contextMenu.resourceId) {
    setAutopilotToResource(state.contextMenu.resourceId, "orbit", ORBIT_RANGE_PRESETS.standard);
  }
  hideResourceContextMenu();
});
ui.resourceOrbitWideButton.addEventListener("click", () => {
  if (state.contextMenu.resourceId) {
    setAutopilotToResource(state.contextMenu.resourceId, "orbit", ORBIT_RANGE_PRESETS.wide);
  }
  hideResourceContextMenu();
});
ui.resourceMineButton.addEventListener("click", () => {
  if (state.contextMenu.resourceId) {
    setAutopilotToResource(state.contextMenu.resourceId, "mine", ORBIT_RANGE_PRESETS.tight);
  }
  hideResourceContextMenu();
});
ui.pdsMode1Button.addEventListener("click", () => setPdsMode(1));
ui.pdsMode2Button.addEventListener("click", () => setPdsMode(2));
ui.pdsMode3Button.addEventListener("click", () => setPdsMode(3));
ui.tutorialToggle.addEventListener("click", () => {
  state.tutorialCollapsed = !state.tutorialCollapsed;
  markUiDirty();
  renderUI();
});
ui.combatShipButton.addEventListener("click", () => {
  unlockMusicPlayback();
  applyStarterShip("combat");
});
ui.haulerShipButton.addEventListener("click", () => {
  unlockMusicPlayback();
  applyStarterShip("hauler");
});
ui.miningShipButton.addEventListener("click", () => {
  unlockMusicPlayback();
  applyStarterShip("mining");
});
ui.explorerShipButton.addEventListener("click", () => {
  unlockMusicPlayback();
  applyStarterShip("explorer");
});
canvas.addEventListener("click", (event) => {
  if (!state.starterShipId) {
    return;
  }

  unlockMusicPlayback();
  hideResourceContextMenu();

  const clickedStation = findClickedStation(event.clientX, event.clientY);
  if (clickedStation) {
    setAutopilotToStation(clickedStation.id);
  }
});
canvas.addEventListener("contextmenu", (event) => {
  if (!state.starterShipId) {
    return;
  }

  unlockMusicPlayback();
  event.preventDefault();
  const clickedResource = findClickedResource(event.clientX, event.clientY);
  if (!clickedResource) {
    hideResourceContextMenu();
    return;
  }

  state.activeResourceId = clickedResource.id;
  showResourceContextMenu(clickedResource, event.clientX, event.clientY);
});
musicPlayer.addEventListener("ended", nextMusicTrack);

state.multiplayer.playerName = getPlayerName();
spawnWorld("solo-sector");
addLog("Flight computer online.");
addLog("Initial berth secured at Prospect Haven.");
document.body.classList.add("overlay-open");
resizeCanvas();
syncMusicTrack();
renderUI();
requestAnimationFrame(tick);
