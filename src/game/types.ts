export type Language = 'ar' | 'en';

export type SceneLayoutMode = 'wide' | 'portrait';

export type ScreenMode =
  | 'TITLE'
  | 'CUSTOMIZE_GIRL'
  | 'CHOOSE_CAT'
  | 'PLAYING'
  | 'PAUSED'
  | 'LEDGER';

export type RecipeId = 'coffee' | 'tea' | 'cupcake';

export type CatBreedId = 'orange' | 'black' | 'white' | 'tabby';

export type StationId =
  | 'coffee'
  | 'tea'
  | 'prep'
  | 'oven'
  | 'counter'
  | 'trash'
  | 'catbed';

export type HairStyleId = 'bob' | 'long' | 'buns' | 'ponytail' | 'hijab';

export type OutfitId = 'apron_pink' | 'cardigan_rose' | 'vest_cocoa' | 'sailor_cream' | 'tunic_modest';

export type AccessoryId = 'none' | 'cat_ears' | 'bow' | 'flower' | 'beret' | 'glasses';

export interface GirlCustomization {
  name: string;
  skinTone: string;
  hairStyle: HairStyleId;
  hairColor: string;
  eyeColor: string;
  outfit: OutfitId;
  accessory: AccessoryId;
}

export interface CatConfig {
  breed: CatBreedId;
  name: string;
}

export interface CatMeters {
  hunger: number; // 0..100
  happiness: number; // 0..100
  cleanliness: number; // 0..100
  energy: number; // 0..100
}

export type CatAction = 'idle' | 'walk' | 'eat' | 'pet' | 'play' | 'bathe' | 'sleep' | 'happy';

export interface AudioSettings {
  musicVolume: number; // 0..1
  sfxVolume: number; // 0..1
  muted: boolean;
}

export interface DaySummary {
  day: number;
  sales: number;
  tips: number;
  catMoodBonus: number;
  ingredientCosts: number;
  wasteCost: number;
  netProfit: number;
  customersServed: number;
  customersMissed: number;
  itemsWasted: number;
  stars: 1 | 2 | 3;
}

export interface SaveData {
  version: number;
  language: Language;
  girl: GirlCustomization;
  cat: CatConfig;
  catMeters: CatMeters;
  coins: number;
  day: number;
  totalStars: number;
  tutorialCompleted: boolean;
  history: DaySummary[];
  audio: AudioSettings;
  // Reserved for Phase 2 & 3 expansions (upgrades, extra recipes, shop decor)
  unlockedRecipes: RecipeId[];
}

export type PrepStage =
  | 'idle'
  | 'brewing'
  | 'ready_to_finish'
  | 'ready'
  | 'burnt';

export interface StationState {
  id: StationId;
  recipe: RecipeId | null;
  stage: PrepStage;
  progress: number; // 0..1
  burnProgress: number; // 0..1 for oven items left too long
  duration: number;
  pulseTimer: number;
}

export interface HandItem {
  recipe: RecipeId;
  stage: 'batter' | 'ready' | 'burnt';
}

export interface CustomerArchetype {
  id: string;
  skinTone: string;
  hairColor: string;
  hairStyle: 'short' | 'bob' | 'curly' | 'hijab' | 'cap';
  outfitColor: string;
  accentColor: string;
}

export interface CustomerEntity {
  id: number;
  archetype: CustomerArchetype;
  slotIndex: number; // 0, 1, 2
  x: number;
  y: number;
  targetX: number;
  state: 'entering' | 'waiting' | 'happy' | 'leaving';
  order: RecipeId;
  patience: number; // 0..1
  maxPatienceSec: number;
  animTimer: number;
  bubblePop: number;
  leaveMood: 'happy' | 'sad';
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  type: 'steam' | 'heart' | 'sparkle' | 'bubble' | 'zzz' | 'smoke' | 'coin' | 'crumb';
  color?: string;
  text?: string;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type TutorialStepId =
  | 'welcome'
  | 'brew_coffee'
  | 'finish_coffee'
  | 'serve_coffee'
  | 'care_cat'
  | 'prep_cupcake'
  | 'done';

export interface HudSnapshot {
  day: number;
  dayTimeSec: number;
  dayDurationSec: number;
  coins: number;
  todaySales: number;
  todayTips: number;
  todayCosts: number;
  todayWaste: number;
  customersServed: number;
  customersMissed: number;
  handItem: HandItem | null;
  catMeters: CatMeters;
  catAction: CatAction;
  tutorialStep: TutorialStepId | null;
  paused: boolean;
  lastNotice: { key: string; arg?: string; seq: number } | null;
  activeStations: Record<'coffee' | 'tea' | 'prep' | 'oven', StationState>;
  waitingCount: number;
}

export interface GameConfig {
  girl: GirlCustomization;
  cat: CatConfig;
  catMeters: CatMeters;
  day: number;
  coins: number;
  tutorialActive: boolean;
}
