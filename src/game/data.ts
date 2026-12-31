import {
  AccessoryId,
  CatBreedId,
  CustomerArchetype,
  HairStyleId,
  OutfitId,
  RecipeId,
  Rect
} from './types';

export const CANVAS_W = 480;
export const CANVAS_H = 270;
export const PORTRAIT_W = 270;
export const PORTRAIT_H = 380;
export const DAY_DURATION_SEC = 240; // 4 full minutes per day

export const SKIN_TONES = [
  '#ffe5d1',
  '#f6c8a8',
  '#e2a882',
  '#c4845d',
  '#8f583c'
];

export const HAIR_COLORS = [
  '#3e2423', // espresso
  '#7c4838', // warm cocoa
  '#c97754', // honey auburn
  '#f2a3b8', // strawberry pink
  '#f0cfa0', // vanilla blonde
  '#9e738f', // dusty plum hijab/hair
  '#7f9c88', // sage hijab/hair
  '#d98da2'  // rose hijab/hair
];

export const EYE_COLORS = [
  '#422624',
  '#6c8c64',
  '#5d86a8',
  '#8c587c',
  '#b57c3a'
];

export const HAIR_STYLES: HairStyleId[] = ['bob', 'long', 'buns', 'ponytail', 'hijab'];

export const OUTFITS: OutfitId[] = [
  'apron_pink',
  'cardigan_rose',
  'vest_cocoa',
  'sailor_cream',
  'tunic_modest'
];

export const ACCESSORIES: AccessoryId[] = [
  'none',
  'cat_ears',
  'bow',
  'flower',
  'beret',
  'glasses'
];

export interface CatBreedDef {
  id: CatBreedId;
  coat: string;
  shade: string;
  highlight: string;
  belly: string;
  eyeColor: string;
  earInner: string;
  tipMultiplier: number;
  patienceMultiplier: number;
  bakeSpeedMultiplier: number;
  wasteMultiplier: number;
}

export const CAT_BREEDS: Record<CatBreedId, CatBreedDef> = {
  orange: {
    id: 'orange',
    coat: '#ec9c58',
    shade: '#c97136',
    highlight: '#f7c188',
    belly: '#fff0dd',
    eyeColor: '#4c321d',
    earInner: '#f4a3b5',
    tipMultiplier: 1.3,
    patienceMultiplier: 1,
    bakeSpeedMultiplier: 1,
    wasteMultiplier: 1
  },
  black: {
    id: 'black',
    coat: '#3d2f36',
    shade: '#261b20',
    highlight: '#5e4954',
    belly: '#56414c',
    eyeColor: '#f5d264',
    earInner: '#c87e90',
    tipMultiplier: 1,
    patienceMultiplier: 1.25,
    bakeSpeedMultiplier: 1,
    wasteMultiplier: 1
  },
  white: {
    id: 'white',
    coat: '#fff6ee',
    shade: '#e6d3c7',
    highlight: '#ffffff',
    belly: '#fffbf7',
    eyeColor: '#76a4c2',
    earInner: '#f5b5c5',
    tipMultiplier: 1,
    patienceMultiplier: 1,
    bakeSpeedMultiplier: 1.3,
    wasteMultiplier: 1
  },
  tabby: {
    id: 'tabby',
    coat: '#9d959b',
    shade: '#6e646c',
    highlight: '#c6bec4',
    belly: '#f5edf2',
    eyeColor: '#88aa68',
    earInner: '#f0a6b8',
    tipMultiplier: 1,
    patienceMultiplier: 1,
    bakeSpeedMultiplier: 1,
    wasteMultiplier: 0.5
  }
};

export interface RecipeDef {
  id: RecipeId;
  cost: number;
  price: number;
  baseTip: number;
  prepSec: number; // brew/mix duration
  bakeSec: number; // oven duration if applicable
  burnSec: number; // extra seconds before burning after golden
  color: string;
}

export const RECIPES: Record<RecipeId, RecipeDef> = {
  coffee: {
    id: 'coffee',
    cost: 3,
    price: 10,
    baseTip: 4,
    prepSec: 3.4,
    bakeSec: 0,
    burnSec: 0,
    color: '#7a4936'
  },
  tea: {
    id: 'tea',
    cost: 2,
    price: 9,
    baseTip: 4,
    prepSec: 2.8,
    bakeSec: 0,
    burnSec: 0,
    color: '#c98862'
  },
  cupcake: {
    id: 'cupcake',
    cost: 5,
    price: 16,
    baseTip: 6,
    prepSec: 2.0,
    bakeSec: 5.5,
    burnSec: 9.5,
    color: '#f49bb4'
  }
};

// Interactive station hitboxes inside 480x270 native pixel canvas
export const STATION_RECTS: Record<'coffee' | 'tea' | 'prep' | 'oven' | 'trash' | 'catbed', Rect> = {
  coffee: { x: 112, y: 112, w: 54, h: 48 },
  tea: { x: 174, y: 114, w: 46, h: 46 },
  prep: { x: 230, y: 122, w: 58, h: 38 },
  oven: { x: 298, y: 108, w: 66, h: 54 },
  trash: { x: 374, y: 128, w: 34, h: 42 },
  catbed: { x: 400, y: 186, w: 62, h: 44 }
};

// Customer waiting positions along front of service counter (wide/desktop)
export const CUSTOMER_SLOTS: { x: number; y: number }[] = [
  { x: 165, y: 204 },
  { x: 235, y: 204 },
  { x: 305, y: 204 }
];

// Portrait mobile layout (270x380) — big, thumb-friendly stations at top, counter middle, customers below
export const PORTRAIT_STATION_RECTS: Record<'coffee' | 'tea' | 'prep' | 'oven' | 'trash' | 'catbed', Rect> = {
  coffee: { x: 8, y: 112, w: 62, h: 60 },
  tea: { x: 74, y: 114, w: 56, h: 58 },
  prep: { x: 134, y: 118, w: 62, h: 54 },
  oven: { x: 200, y: 108, w: 64, h: 64 },
  trash: { x: 10, y: 214, w: 40, h: 44 },
  catbed: { x: 178, y: 318, w: 82, h: 54 }
};

export const PORTRAIT_CUSTOMER_SLOTS: { x: number; y: number }[] = [
  { x: 64, y: 298 },
  { x: 135, y: 298 },
  { x: 206, y: 298 }
];

export const CUSTOMER_ARCHETYPES: CustomerArchetype[] = [
  {
    id: 'c1',
    skinTone: '#f8d2b6',
    hairColor: '#5c362c',
    hairStyle: 'bob',
    outfitColor: '#d98899',
    accentColor: '#fff2e2'
  },
  {
    id: 'c2',
    skinTone: '#e6ae88',
    hairColor: '#9c7894',
    hairStyle: 'hijab',
    outfitColor: '#f2e0cd',
    accentColor: '#b56e80'
  },
  {
    id: 'c3',
    skinTone: '#c88962',
    hairColor: '#362120',
    hairStyle: 'curly',
    outfitColor: '#7ea689',
    accentColor: '#f7e5cf'
  },
  {
    id: 'c4',
    skinTone: '#ffe6d2',
    hairColor: '#c97c4c',
    hairStyle: 'short',
    outfitColor: '#7498b8',
    accentColor: '#fcecd8'
  },
  {
    id: 'c5',
    skinTone: '#945b3e',
    hairColor: '#3a2220',
    hairStyle: 'cap',
    outfitColor: '#e8b664',
    accentColor: '#59332b'
  },
  {
    id: 'c6',
    skinTone: '#f2c1a0',
    hairColor: '#7c9a87',
    hairStyle: 'hijab',
    outfitColor: '#c98873',
    accentColor: '#fff3e6'
  }
];
