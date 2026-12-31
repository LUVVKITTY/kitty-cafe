import {
  CANVAS_H,
  CANVAS_W,
  CAT_BREEDS,
  PORTRAIT_H,
  PORTRAIT_STATION_RECTS,
  PORTRAIT_W,
  STATION_RECTS
} from './data';
import {
  CatAction,
  CatBreedId,
  CustomerEntity,
  GirlCustomization,
  HandItem,
  Particle,
  RecipeId,
  StationState
} from './types';

const OUTLINE = '#2d1818';

function r(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function outlineBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  border = OUTLINE
): void {
  r(ctx, x, y, w, h, border);
  r(ctx, x + 1, y + 1, w - 2, h - 2, fill);
}

// ---------- ITEM ICONS (16x16 native pixel coordinates) ----------
export function drawRecipeIcon(
  ctx: CanvasRenderingContext2D,
  recipe: RecipeId,
  x: number,
  y: number,
  scale = 1,
  stage: 'batter' | 'ready' | 'burnt' = 'ready',
  time = 0
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  if (stage === 'burnt') {
    r(ctx, 3, 8, 10, 6, '#3a2c2c');
    r(ctx, 2, 7, 12, 2, '#241919');
    r(ctx, 4, 4, 8, 4, '#473636');
    r(ctx, 5, 5, 2, 1, '#614d4d');
    const puff = Math.floor(time * 4) % 2;
    r(ctx, 5, 1 + puff, 2, 2, '#7d6e6e');
    r(ctx, 9, 2 - puff, 2, 2, '#9a8b8b');
    ctx.restore();
    return;
  }

  if (recipe === 'coffee') {
    // Saucer
    r(ctx, 2, 12, 12, 2, OUTLINE);
    r(ctx, 3, 12, 10, 1, '#f4e3d2');
    // Cup handle
    r(ctx, 11, 6, 3, 4, OUTLINE);
    r(ctx, 11, 7, 2, 2, '#fff6eb');
    // Cup body
    outlineBox(ctx, 3, 5, 9, 8, '#fff6eb');
    r(ctx, 4, 10, 7, 2, '#e6ccb2');
    r(ctx, 4, 7, 7, 2, '#f49bb4'); // cute pink cup band
    r(ctx, 7, 7, 1, 1, '#fff6eb'); // tiny dot
    // Espresso + foam top
    r(ctx, 4, 5, 7, 2, '#7a4936');
    r(ctx, 5, 5, 4, 1, '#c89b7e');
    // Rising pixel steam
    const sy = Math.floor(time * 3) % 3;
    r(ctx, 5, 2 - sy * 0.5, 1, 2, '#fff6eb');
    r(ctx, 8, 1 + (sy % 2), 1, 2, '#fff6eb');
  } else if (recipe === 'tea') {
    // Saucer
    r(ctx, 2, 12, 12, 2, OUTLINE);
    r(ctx, 3, 12, 10, 1, '#f7e6d8');
    // Handle
    r(ctx, 11, 7, 3, 3, OUTLINE);
    r(ctx, 11, 8, 2, 1, '#ffd6e2');
    // Teacup
    outlineBox(ctx, 3, 6, 9, 7, '#ffe4ec');
    r(ctx, 4, 10, 7, 2, '#e8a8bc');
    // Tea liquid + honey leaf
    r(ctx, 4, 6, 7, 2, '#c87e4c');
    r(ctx, 6, 6, 2, 1, '#f5c767');
    // Teabag string
    r(ctx, 10, 6, 1, 3, OUTLINE);
    r(ctx, 9, 9, 3, 2, OUTLINE);
    r(ctx, 10, 9, 1, 1, '#8bb08a');
    // Gentle steam
    const sy = Math.floor(time * 2.5) % 2;
    r(ctx, 6, 3 - sy, 1, 2, '#fff8f0');
    r(ctx, 8, 2 + sy, 1, 2, '#fff8f0');
  } else if (recipe === 'cupcake') {
    if (stage === 'batter') {
      // Mixing bowl with vanilla batter
      outlineBox(ctx, 2, 7, 12, 6, '#f49bb4');
      r(ctx, 3, 10, 10, 2, '#d47490');
      r(ctx, 3, 6, 10, 3, '#fff3dc');
      r(ctx, 4, 5, 8, 1, '#f5dfb8');
      r(ctx, 5, 7, 2, 1, '#ffffff');
      // Wooden spoon
      r(ctx, 10, 2, 2, 5, '#8c584c');
      r(ctx, 11, 1, 1, 2, '#6b4039');
    } else {
      // Wrapper
      r(ctx, 3, 9, 10, 5, OUTLINE);
      r(ctx, 4, 9, 8, 4, '#f2d3b3');
      r(ctx, 5, 9, 1, 4, '#d9a77e');
      r(ctx, 7, 9, 1, 4, '#d9a77e');
      r(ctx, 9, 9, 1, 4, '#d9a77e');
      // Sponge rim
      r(ctx, 2, 7, 12, 3, OUTLINE);
      r(ctx, 3, 8, 10, 1, '#e6ae73');
      // Vanilla cream frosting swirl
      r(ctx, 3, 4, 10, 4, OUTLINE);
      r(ctx, 4, 5, 8, 3, '#fff6eb');
      r(ctx, 5, 3, 6, 3, '#fffdf9');
      r(ctx, 6, 2, 4, 2, '#ffffff');
      // Strawberry on top
      r(ctx, 6, 1, 4, 3, OUTLINE);
      r(ctx, 7, 1, 2, 2, '#e85b7c');
      r(ctx, 7, 0, 2, 1, '#6d9c66');
      // Sprinkles
      r(ctx, 4, 6, 1, 1, '#f49bb4');
      r(ctx, 10, 6, 1, 1, '#8bb08a');
      r(ctx, 8, 5, 1, 1, '#f2be5c');
    }
  }

  ctx.restore();
}

export function drawPixelHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  color = '#f06e95'
): void {
  const rows = [
    '.XX.XX.',
    'XXXXXXX',
    'XXXXXXX',
    '.XXXXX.',
    '..XXX..',
    '...X...'
  ];
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) {
      if (row[rx] === 'X') {
        r(ctx, rx * scale, ry * scale, scale, scale, color);
      }
    }
  });
  ctx.restore();
}

export function drawPixelCoin(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  r(ctx, 1, 0, 4, 6, OUTLINE);
  r(ctx, 0, 1, 6, 4, OUTLINE);
  r(ctx, 1, 1, 4, 4, '#f2be5c');
  r(ctx, 2, 1, 2, 2, '#ffe59c');
  r(ctx, 2, 2, 1, 2, '#b87e28');
  ctx.restore();
}

// ---------- CUSTOMIZABLE GIRL BARISTA SPRITE (24x34 native) ----------
export function drawGirlSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  girl: GirlCustomization,
  scale = 1,
  time = 0,
  action: 'idle' | 'walk' | 'work' | 'happy' = 'idle',
  handItem: HandItem | null = null,
  frontOnly = false
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const bob =
    action === 'happy'
      ? -Math.abs(Math.sin(time * 12)) * 2
      : action === 'walk'
      ? Math.abs(Math.sin(time * 10)) * 1
      : Math.floor(Math.sin(time * 2.5) + 0.5) * 0.5;
  const blink = Math.sin(time * 1.6) > 0.96;

  ctx.translate(0, Math.round(bob));

  // Shadow (only in-game)
  if (!frontOnly) {
    r(ctx, -8, 12, 16, 3, 'rgba(45,24,24,0.22)');
  }

  // Back hair layer
  if (girl.hairStyle === 'long') {
    r(ctx, -9, -18, 18, 22, OUTLINE);
    r(ctx, -8, -17, 16, 20, girl.hairColor);
    r(ctx, -7, -16, 3, 16, 'rgba(255,255,255,0.16)');
  } else if (girl.hairStyle === 'hijab') {
    // Graceful draped hijab shawl behind & around shoulders
    r(ctx, -10, -21, 20, 22, OUTLINE);
    r(ctx, -9, -20, 18, 20, girl.hairColor);
    r(ctx, -9, -3, 18, 6, girl.hairColor);
    r(ctx, -8, -19, 4, 10, 'rgba(255,255,255,0.2)');
    r(ctx, 5, -14, 3, 14, 'rgba(45,24,24,0.15)');
  } else if (girl.hairStyle === 'ponytail') {
    r(ctx, 6, -18, 6, 12, OUTLINE);
    r(ctx, 7, -17, 4, 10, girl.hairColor);
  } else if (girl.hairStyle === 'buns') {
    // Left bun
    r(ctx, -12, -23, 6, 6, OUTLINE);
    r(ctx, -11, -22, 4, 4, girl.hairColor);
    // Right bun
    r(ctx, 6, -23, 6, 6, OUTLINE);
    r(ctx, 7, -22, 4, 4, girl.hairColor);
  }

  // Legs / Shoes
  const stepL = action === 'walk' ? Math.sin(time * 10) * 1.5 : 0;
  r(ctx, -5, 7 + stepL, 4, 5, OUTLINE);
  r(ctx, -4, 8 + stepL, 2, 3, '#59332b');
  r(ctx, 1, 7 - stepL, 4, 5, OUTLINE);
  r(ctx, 2, 8 - stepL, 2, 3, '#59332b');

  // Outfit Palette
  const outfitMap = {
    apron_pink: { top: '#fff6eb', dress: '#f49bb4', trim: '#e86b92' },
    cardigan_rose: { top: '#d98899', dress: '#fff2e2', trim: '#b05f72' },
    vest_cocoa: { top: '#6b4039', dress: '#fff3e4', trim: '#c98a64' },
    sailor_cream: { top: '#fff6eb', dress: '#98bdd1', trim: '#5f879e' },
    tunic_modest: { top: '#c98a94', dress: '#f5e4d2', trim: '#8c584c' }
  }[girl.outfit];

  // Body / Dress
  const bodyH = girl.outfit === 'tunic_modest' ? 12 : 10;
  r(ctx, -7, -3, 14, bodyH + 1, OUTLINE);
  r(ctx, -6, -2, 12, bodyH - 1, outfitMap.top);
  // Apron / Front detail
  r(ctx, -4, 0, 8, bodyH - 3, outfitMap.dress);
  r(ctx, -4, 3, 8, 1, outfitMap.trim);
  // Cute bow or collar on chest
  if (girl.outfit === 'apron_pink' || girl.outfit === 'sailor_cream') {
    r(ctx, -2, -1, 4, 2, outfitMap.trim);
  }
  if (girl.outfit === 'tunic_modest') {
    r(ctx, -6, 6, 12, 2, outfitMap.trim);
  }

  // Arms
  const armBob = action === 'work' ? Math.sin(time * 14) * 2 : 0;
  r(ctx, -9, -2 + armBob, 3, 6, OUTLINE);
  r(ctx, -8, -1 + armBob, 1, 3, outfitMap.top);
  r(ctx, -8, 2 + armBob, 1, 1, girl.skinTone);

  r(ctx, 6, -2 - armBob, 3, 6, OUTLINE);
  r(ctx, 7, -1 - armBob, 1, 3, outfitMap.top);
  r(ctx, 7, 2 - armBob, 1, 1, girl.skinTone);

  // Head base
  r(ctx, -7, -19, 14, 16, OUTLINE);
  r(ctx, -6, -18, 12, 14, girl.skinTone);

  // Hair / Hijab front framing
  if (girl.hairStyle === 'hijab') {
    // Inner cream undercap strip
    r(ctx, -6, -18, 12, 2, '#fff5eb');
    // Curved side folds of hijab framing cheeks
    r(ctx, -8, -20, 16, 4, OUTLINE);
    r(ctx, -7, -19, 14, 3, girl.hairColor);
    r(ctx, -8, -17, 3, 13, girl.hairColor);
    r(ctx, 5, -17, 3, 13, girl.hairColor);
    r(ctx, -6, -6, 12, 4, girl.hairColor);
    r(ctx, -6, -19, 5, 1, 'rgba(255,255,255,0.32)');
    // Modest chest drape
    r(ctx, -5, -3, 10, 3, girl.hairColor);
    r(ctx, -4, -1, 8, 1, 'rgba(45,24,24,0.16)');
  } else {
    // Top cap & bangs
    r(ctx, -8, -21, 16, 7, OUTLINE);
    r(ctx, -7, -20, 14, 6, girl.hairColor);
    r(ctx, -6, -19, 4, 2, 'rgba(255,255,255,0.28)');
    // Side hair tufts
    r(ctx, -8, -15, 3, girl.hairStyle === 'long' ? 12 : 8, girl.hairColor);
    r(ctx, 5, -15, 3, girl.hairStyle === 'long' ? 12 : 8, girl.hairColor);
    // Wispy bangs
    r(ctx, -5, -15, 2, 2, girl.hairColor);
    r(ctx, -1, -15, 2, 2, girl.hairColor);
    r(ctx, 3, -15, 2, 2, girl.hairColor);
  }

  // Face features
  if (blink || action === 'happy') {
    r(ctx, -4, -11, 2, 1, OUTLINE);
    r(ctx, 2, -11, 2, 1, OUTLINE);
  } else {
    r(ctx, -4, -12, 2, 3, girl.eyeColor);
    r(ctx, -4, -12, 1, 1, '#ffffff');
    r(ctx, 2, -12, 2, 3, girl.eyeColor);
    r(ctx, 2, -12, 1, 1, '#ffffff');
  }
  // Rosy pixel cheeks
  r(ctx, -5, -9, 2, 1, '#f49bb4');
  r(ctx, 3, -9, 2, 1, '#f49bb4');
  // Sweet smile
  r(ctx, -1, -8, 2, 1, '#7a4545');

  // Accessories
  if (girl.accessory === 'cat_ears') {
    r(ctx, -7, -24, 4, 4, OUTLINE);
    r(ctx, -6, -23, 2, 2, '#f49bb4');
    r(ctx, 3, -24, 4, 4, OUTLINE);
    r(ctx, 4, -23, 2, 2, '#f49bb4');
  } else if (girl.accessory === 'bow') {
    r(ctx, -5, -24, 10, 4, OUTLINE);
    r(ctx, -4, -23, 3, 2, '#e85b84');
    r(ctx, 1, -23, 3, 2, '#e85b84');
    r(ctx, -1, -23, 2, 2, '#ffd6e2');
  } else if (girl.accessory === 'flower') {
    r(ctx, 4, -20, 4, 4, '#fff6eb');
    r(ctx, 5, -19, 2, 2, '#f2be5c');
    r(ctx, 4, -19, 1, 2, '#f49bb4');
    r(ctx, 7, -19, 1, 2, '#f49bb4');
  } else if (girl.accessory === 'beret') {
    r(ctx, -8, -24, 16, 4, OUTLINE);
    r(ctx, -7, -23, 14, 3, '#c95e7a');
    r(ctx, -1, -25, 2, 2, '#963b54');
  } else if (girl.accessory === 'glasses') {
    r(ctx, -5, -13, 4, 4, '#6b4039');
    r(ctx, -4, -12, 2, 2, 'rgba(255,255,255,0.28)');
    r(ctx, 1, -13, 4, 4, '#6b4039');
    r(ctx, 2, -12, 2, 2, 'rgba(255,255,255,0.28)');
    r(ctx, -1, -11, 2, 1, '#6b4039');
  }

  // Carried item tray above hands
  if (handItem && !frontOnly) {
    drawRecipeIcon(ctx, handItem.recipe, -8, -32, 1, handItem.stage, time);
  }

  ctx.restore();
}

// ---------- ANIMATED CAT SPRITE (Original 4 breeds) ----------
export function drawCatSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  breedId: CatBreedId,
  action: CatAction,
  time = 0,
  scale = 1,
  flip = false
): void {
  const b = CAT_BREEDS[breedId];
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(flip ? -scale : scale, scale);

  const wag = Math.round(Math.sin(time * (action === 'play' || action === 'happy' ? 10 : 3.2)) * 2);
  const hop =
    action === 'play'
      ? -Math.abs(Math.sin(time * 9)) * 4
      : action === 'happy' || action === 'pet'
      ? -Math.abs(Math.sin(time * 6)) * 1.5
      : 0;
  const blink = Math.sin(time * 1.8) > 0.94;

  // Soft shadow
  r(ctx, -9, 5, 18, 3, 'rgba(45,24,24,0.22)');

  ctx.translate(0, Math.round(hop));

  if (action === 'sleep') {
    // Curled cozy loaf
    r(ctx, -9, -4, 18, 10, OUTLINE);
    r(ctx, -8, -3, 16, 8, b.coat);
    r(ctx, -7, -2, 8, 5, b.highlight);
    // Tail wrapped snugly
    r(ctx, 2, 2, 7, 3, b.shade);
    // Little sleeping head
    r(ctx, -10, -7, 10, 8, OUTLINE);
    r(ctx, -9, -6, 8, 6, b.coat);
    // Ears
    r(ctx, -9, -9, 3, 3, OUTLINE);
    r(ctx, -8, -8, 1, 2, b.earInner);
    r(ctx, -4, -9, 3, 3, OUTLINE);
    r(ctx, -3, -8, 1, 2, b.earInner);
    // Closed peaceful eyes
    r(ctx, -7, -3, 2, 1, OUTLINE);
    r(ctx, -4, -3, 1, 1, '#f49bb4');
    // Tabby stripes
    if (breedId === 'tabby' || breedId === 'orange') {
      r(ctx, -1, -2, 2, 4, b.shade);
      r(ctx, 3, -2, 2, 4, b.shade);
    }
    ctx.restore();
    return;
  }

  // Animated tail behind body
  r(ctx, 6, -4 + wag, 3, 8, OUTLINE);
  r(ctx, 7, -3 + wag, 1, 6, b.coat);
  if (breedId === 'tabby' || breedId === 'orange') {
    r(ctx, 7, -1 + wag, 1, 2, b.shade);
  }

  // Body
  r(ctx, -7, -4, 14, 10, OUTLINE);
  r(ctx, -6, -3, 12, 8, b.coat);
  // Belly patch
  r(ctx, -4, 0, 8, 4, b.belly);
  // Stripes for tabby & orange
  if (breedId === 'tabby' || breedId === 'orange') {
    r(ctx, -5, -2, 2, 2, b.shade);
    r(ctx, 3, -2, 2, 2, b.shade);
  }
  // Paws
  const pawShift = action === 'walk' ? Math.round(Math.sin(time * 12)) : 0;
  r(ctx, -6, 4 + pawShift, 4, 3, OUTLINE);
  r(ctx, -5, 4 + pawShift, 2, 2, b.belly);
  r(ctx, 2, 4 - pawShift, 4, 3, OUTLINE);
  r(ctx, 3, 4 - pawShift, 2, 2, b.belly);

  // Cute collar with tiny bell
  r(ctx, -5, -4, 10, 2, '#e86b92');
  r(ctx, -1, -3, 2, 2, '#f2be5c');

  // Head
  r(ctx, -8, -14, 16, 11, OUTLINE);
  r(ctx, -7, -13, 14, 9, b.coat);
  // Forehead stripes
  if (breedId === 'tabby' || breedId === 'orange') {
    r(ctx, -2, -13, 1, 3, b.shade);
    r(ctx, 1, -13, 1, 3, b.shade);
  }

  // Ears
  r(ctx, -8, -18, 5, 5, OUTLINE);
  r(ctx, -7, -17, 3, 3, b.coat);
  r(ctx, -6, -16, 1, 2, b.earInner);

  r(ctx, 3, -18, 5, 5, OUTLINE);
  r(ctx, 4, -17, 3, 3, b.coat);
  r(ctx, 5, -16, 1, 2, b.earInner);

  // Eyes
  if (action === 'pet' || action === 'happy' || blink) {
    // Happy curved lines
    r(ctx, -5, -9, 3, 1, OUTLINE);
    r(ctx, 2, -9, 3, 1, OUTLINE);
  } else {
    r(ctx, -5, -10, 3, 3, b.eyeColor);
    r(ctx, -5, -10, 1, 1, '#ffffff');
    r(ctx, 2, -10, 3, 3, b.eyeColor);
    r(ctx, 2, -10, 1, 1, '#ffffff');
  }
  // Tiny pink nose + blush
  r(ctx, -1, -7, 2, 1, '#f49bb4');
  r(ctx, -6, -7, 2, 1, '#f8b4c4');
  r(ctx, 4, -7, 2, 1, '#f8b4c4');

  // Action props
  if (action === 'eat') {
    // Little ceramic fish bowl in front
    r(ctx, -14, 2, 7, 4, OUTLINE);
    r(ctx, -13, 3, 5, 2, '#f49bb4');
    r(ctx, -12, 1, 3, 2, '#9dc0d1');
  } else if (action === 'play') {
    // Bouncing strawberry yarn ball!
    const bx = Math.round(Math.sin(time * 8) * 3) - 13;
    const by = Math.round(Math.abs(Math.cos(time * 8)) * 3);
    r(ctx, bx, 1 - by, 6, 6, OUTLINE);
    r(ctx, bx + 1, 2 - by, 4, 4, '#e86b92');
    r(ctx, bx + 2, 2 - by, 2, 2, '#ffd6e2');
  } else if (action === 'bathe') {
    // White fluffy soap foam crown!
    r(ctx, -5, -16, 10, 3, '#ffffff');
    r(ctx, -3, -18, 6, 2, '#e8f6ff');
    r(ctx, 4, -4, 4, 4, '#e8f6ff');
  }

  ctx.restore();
}

// ---------- CUSTOMER SPRITE ----------
export function drawCustomerSprite(
  ctx: CanvasRenderingContext2D,
  customer: CustomerEntity,
  time: number,
  spriteScale = 1,
  bubbleScale = 1
): void {
  const { archetype, x, y, state, animTimer, order, patience, bubblePop } = customer;
  const walkBob =
    state === 'entering' || state === 'leaving'
      ? Math.abs(Math.sin(animTimer * 10)) * 2
      : Math.sin(time * 2 + customer.id) * 0.5;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(spriteScale, spriteScale);

  // Ground shadow
  r(ctx, -8, 12, 16, 3, 'rgba(45,24,24,0.22)');

  ctx.translate(0, Math.round(-walkBob));

  // Legs
  r(ctx, -5, 7, 4, 5, OUTLINE);
  r(ctx, -4, 8, 2, 3, '#4c322c');
  r(ctx, 1, 7, 4, 5, OUTLINE);
  r(ctx, 2, 8, 2, 3, '#4c322c');

  // Outfit body
  r(ctx, -7, -3, 14, 11, OUTLINE);
  r(ctx, -6, -2, 12, 9, archetype.outfitColor);
  r(ctx, -2, -1, 4, 4, archetype.accentColor);

  // Head
  r(ctx, -7, -18, 14, 15, OUTLINE);
  r(ctx, -6, -17, 12, 13, archetype.skinTone);

  // Hair / Hijab / Cap
  if (archetype.hairStyle === 'hijab') {
    r(ctx, -8, -19, 16, 4, OUTLINE);
    r(ctx, -7, -18, 14, 3, archetype.hairColor);
    r(ctx, -8, -15, 3, 11, archetype.hairColor);
    r(ctx, 5, -15, 3, 11, archetype.hairColor);
    r(ctx, -6, -5, 12, 4, archetype.hairColor);
  } else if (archetype.hairStyle === 'cap') {
    r(ctx, -8, -20, 16, 6, OUTLINE);
    r(ctx, -7, -19, 14, 5, archetype.accentColor);
    r(ctx, -7, -15, 16, 2, archetype.accentColor);
  } else {
    r(ctx, -8, -20, 16, 7, OUTLINE);
    r(ctx, -7, -19, 14, 6, archetype.hairColor);
    if (archetype.hairStyle === 'bob' || archetype.hairStyle === 'curly') {
      r(ctx, -8, -15, 3, 8, archetype.hairColor);
      r(ctx, 5, -15, 3, 8, archetype.hairColor);
    }
  }

  // Eyes & expression
  if (state === 'happy') {
    r(ctx, -4, -10, 2, 1, OUTLINE);
    r(ctx, 2, -10, 2, 1, OUTLINE);
    r(ctx, -2, -7, 4, 1, '#a04e5e');
  } else if (customer.leaveMood === 'sad' && state === 'leaving') {
    r(ctx, -4, -11, 2, 2, OUTLINE);
    r(ctx, 2, -11, 2, 2, OUTLINE);
    r(ctx, -2, -6, 4, 1, OUTLINE);
  } else {
    r(ctx, -4, -11, 2, 2, OUTLINE);
    r(ctx, 2, -11, 2, 2, OUTLINE);
    r(ctx, -5, -8, 2, 1, '#f29eb3');
    r(ctx, 3, -8, 2, 1, '#f29eb3');
  }

  ctx.restore();

  // Order Speech Bubble & Patience Bar when waiting
  if (state === 'waiting') {
    const popScale = Math.min(1, bubblePop * 1.4) * bubbleScale;
    const bubbleOffsetY = Math.round(28 * spriteScale + 26 * bubbleScale);
    const bx = Math.round(x);
    const by = Math.round(y - bubbleOffsetY + Math.sin(time * 3 + customer.id) * 1.5);

    ctx.save();
    ctx.translate(bx, by + 13 * bubbleScale);
    ctx.scale(popScale, popScale);
    ctx.translate(-13, -13);

    // Bubble frame with danger tint when patience is low
    const borderColor = patience < 0.25 ? '#c93c53' : OUTLINE;
    outlineBox(ctx, 0, 0, 26, 26, '#fffaf2', borderColor);
    // Pointer tail
    r(ctx, 10, 25, 6, 3, borderColor);
    r(ctx, 11, 24, 4, 3, '#fffaf2');

    drawRecipeIcon(ctx, order, 5, 3, 1, 'ready', time);

    // Patience bar inside bottom of bubble (non-hue-only: shrinks + alert flash)
    r(ctx, 3, 20, 20, 4, OUTLINE);
    const pColor = patience > 0.5 ? '#7fb07a' : patience > 0.25 ? '#f2be5c' : '#e0586d';
    const fillW = Math.max(1, Math.round(18 * patience));
    r(ctx, 4, 21, fillW, 2, pColor);

    ctx.restore();
  }

  // Happy floating heart when served
  if (state === 'happy') {
    drawPixelHeart(
      ctx,
      x - 3 * spriteScale,
      y - (34 * spriteScale) - ((time * 12) % 10),
      Math.max(1, Math.round(spriteScale * 0.9)),
      '#f06e95'
    );
  }
}

// ---------- COMPLETE COZY CAFE ROOM (480 x 270 native pixels) ----------
export function drawCafeRoom(
  ctx: CanvasRenderingContext2D,
  dayProgress: number, // 0..1 (morning -> sunset)
  time: number,
  stations: Record<'coffee' | 'tea' | 'prep' | 'oven' | 'trash' | 'catbed', StationState>,
  highlightStation: string | null,
  hoverStation: string | null
): void {
  // 1. Back Wall — warm strawberry-cream stripe wallpaper
  r(ctx, 0, 0, CANVAS_W, 148, '#f6e1dc');
  for (let x = 0; x < CANVAS_W; x += 16) {
    r(ctx, x, 0, 8, 92, '#efd3ce');
  }
  // Subtle diamond wallpaper accents
  for (let x = 4; x < CANVAS_W; x += 24) {
    for (let y = 14; y < 86; y += 24) {
      r(ctx, x, y, 2, 2, '#e3bcc0');
      r(ctx, x + 1, y - 1, 2, 2, '#e3bcc0');
    }
  }

  // Wainscoting lower wall (dusty cocoa trim)
  r(ctx, 0, 92, CANVAS_W, 56, '#c9938e');
  r(ctx, 0, 90, CANVAS_W, 4, OUTLINE);
  r(ctx, 0, 92, CANVAS_W, 2, '#ecd4c6');
  for (let x = 4; x < CANVAS_W; x += 20) {
    outlineBox(ctx, x, 98, 16, 44, '#bc817c', '#8a5452');
    r(ctx, x + 2, 100, 12, 1, '#d7a49f');
  }

  // 2. Wooden Floorboards (warm honey-cocoa planks)
  r(ctx, 0, 148, CANVAS_W, 122, '#b98268');
  for (let y = 148; y < 270; y += 12) {
    r(ctx, 0, y, CANVAS_W, 1, '#8c5b48');
    const offset = ((y / 12) % 2) * 28;
    for (let x = offset; x < CANVAS_W; x += 56) {
      r(ctx, x, y, 1, 12, '#8c5b48');
    }
    // subtle wood highlight
    r(ctx, 0, y + 2, CANVAS_W, 2, 'rgba(255,232,210,0.12)');
  }

  // 3. Entrance Door (far left)
  outlineBox(ctx, 18, 34, 46, 114, '#fff4e6');
  outlineBox(ctx, 22, 38, 38, 106, '#e3c0b0');
  // Frosted window panes on door
  for (let gy = 44; gy <= 72; gy += 16) {
    for (let gx = 27; gx <= 43; gx += 16) {
      outlineBox(ctx, gx, gy, 13, 13, '#d7ebf2', '#8c5b48');
      r(ctx, gx + 2, gy + 2, 3, 2, '#ffffff');
    }
  }
  // Door lower panels
  outlineBox(ctx, 27, 94, 28, 42, '#cfa494', '#8c5b48');
  // Brass knob
  r(ctx, 51, 90, 4, 4, OUTLINE);
  r(ctx, 52, 91, 2, 2, '#f2be5c');
  // Hanging Open Sign
  r(ctx, 35, 62, 12, 7, OUTLINE);
  r(ctx, 36, 63, 10, 5, '#f49bb4');
  // Cozy Welcome Mat
  outlineBox(ctx, 16, 152, 50, 16, '#c97d8d', '#6b4039');
  r(ctx, 20, 156, 42, 8, '#e3a8b5');

  // 4. Sunlit Window (shifts sky color smoothly from morning to sunset!)
  const skyColor =
    dayProgress < 0.35
      ? '#ffd8bf' // warm peach morning
      : dayProgress < 0.68
      ? '#a8d5e5' // crisp cozy noon
      : dayProgress < 0.86
      ? '#f5c28e' // golden afternoon
      : '#e8959d'; // rose-coral sunset
  const skyTop =
    dayProgress < 0.35
      ? '#fce8cf'
      : dayProgress < 0.68
      ? '#cfeaf4'
      : dayProgress < 0.86
      ? '#f7d5a8'
      : '#c97793';

  outlineBox(ctx, 74, 18, 92, 66, '#fff6eb');
  outlineBox(ctx, 79, 23, 82, 56, skyColor, '#8c5b48');
  r(ctx, 80, 24, 80, 24, skyTop);
  // Soft drifting pixel clouds
  const cloudX = 82 + Math.floor((time * 4) % 58);
  r(ctx, cloudX, 34, 18, 6, '#fff8f2');
  r(ctx, cloudX + 4, 31, 10, 3, '#ffffff');
  r(ctx, 80 + ((cloudX + 35) % 60), 48, 14, 5, '#fff8f2');
  // Distant pastel hills
  r(ctx, 80, 66, 80, 12, '#d1b3b8');
  r(ctx, 90, 62, 34, 6, '#c29ca4');
  // Window mullions
  r(ctx, 119, 23, 3, 56, '#fff6eb');
  r(ctx, 79, 50, 82, 3, '#fff6eb');
  // Sheer cream curtains
  r(ctx, 74, 18, 14, 64, '#fff0e6');
  r(ctx, 86, 18, 2, 64, '#e6cfc2');
  r(ctx, 152, 18, 14, 64, '#fff0e6');
  r(ctx, 152, 18, 2, 64, '#e6cfc2');
  // Window sill & mini cactus pot
  outlineBox(ctx, 70, 82, 100, 7, '#6b4039');
  outlineBox(ctx, 90, 72, 10, 10, '#c97864');
  r(ctx, 92, 65, 6, 7, '#7ca37a');
  r(ctx, 94, 63, 2, 2, '#f49bb4');

  // 5. Menu Chalkboard & Framed Cat Art (between window and shelves)
  outlineBox(ctx, 182, 20, 62, 46, '#4a3a3c', '#6b4039');
  r(ctx, 186, 24, 54, 38, '#3b2e31');
  // Tiny menu chalk doodles
  drawRecipeIcon(ctx, 'coffee', 188, 28, 0.9, 'ready', 0);
  drawRecipeIcon(ctx, 'tea', 206, 28, 0.9, 'ready', 0);
  drawRecipeIcon(ctx, 'cupcake', 222, 28, 0.9, 'ready', 0);
  r(ctx, 191, 48, 12, 2, '#f6e8d7');
  r(ctx, 209, 48, 10, 2, '#f49bb4');
  r(ctx, 224, 48, 12, 2, '#f2be5c');
  r(ctx, 191, 54, 42, 2, '#a89698');

  // 6. Multi-Tier Wooden Bakery Shelves (stocked with jars, cups, jam!)
  outlineBox(ctx, 258, 16, 156, 74, '#6b4039');
  r(ctx, 262, 20, 148, 66, '#4d2c28');
  // Shelf planks
  r(ctx, 262, 41, 148, 4, '#8c584c');
  r(ctx, 262, 64, 148, 4, '#8c584c');
  // Top shelf: strawberry jam jars & sugar canisters
  for (let i = 0; i < 4; i++) {
    const jx = 270 + i * 16;
    outlineBox(ctx, jx, 28, 11, 13, '#e86b92');
    r(ctx, jx + 1, 27, 9, 3, '#fff6eb');
    r(ctx, jx + 2, 31, 3, 6, '#f7adc2');
  }
  // Stacked porcelain mugs on top right
  for (let i = 0; i < 3; i++) {
    outlineBox(ctx, 344 + i * 18, 30, 12, 11, i % 2 === 0 ? '#fff6eb' : '#ffd6e2');
  }
  // Middle shelf: cookie jars, tea tins, honey bottle
  for (let i = 0; i < 5; i++) {
    const bx = 268 + i * 26;
    const fill = ['#d9a273', '#8bb08a', '#f49bb4', '#f2be5c', '#c997a8'][i];
    outlineBox(ctx, bx, 49, 18, 15, fill);
    r(ctx, bx + 2, 47, 14, 3, '#fff6eb');
    r(ctx, bx + 4, 54, 10, 4, '#fff6eb');
  }
  // Bottom shelf: warm loaves & pastries in baskets
  for (let i = 0; i < 3; i++) {
    const px = 272 + i * 44;
    outlineBox(ctx, px, 72, 34, 12, '#a86b4c');
    r(ctx, px + 3, 69, 10, 5, '#e8b382');
    r(ctx, px + 14, 69, 10, 5, '#e8b382');
    r(ctx, px + 24, 70, 7, 4, '#f49bb4');
  }
  // Trailing hanging ivy vine on right edge of shelf
  for (let i = 0; i < 6; i++) {
    r(ctx, 412 + (i % 2) * 3, 20 + i * 7, 5, 5, i % 2 === 0 ? '#6e966c' : '#8bb08a');
  }

  // Cute framed cat portrait far right wall
  outlineBox(ctx, 428, 28, 36, 36, '#fff2e6', '#6b4039');
  r(ctx, 434, 34, 24, 24, '#f4c7d2');
  r(ctx, 440, 44, 12, 10, '#6b4039');
  r(ctx, 440, 40, 4, 4, '#6b4039');
  r(ctx, 448, 40, 4, 4, '#6b4039');
  r(ctx, 443, 47, 2, 2, '#fff6eb');
  r(ctx, 447, 47, 2, 2, '#fff6eb');

  // 7. Rear Workstation Counter Line (where coffee, tea, prep, oven live!)
  outlineBox(ctx, 98, 124, 316, 42, '#8c584c');
  r(ctx, 100, 126, 312, 9, '#f6e4d2'); // cream countertop
  r(ctx, 100, 134, 312, 2, '#d4b59e');
  // Cabinet doors underneath
  for (let cx = 108; cx < 395; cx += 48) {
    outlineBox(ctx, cx, 139, 40, 22, '#6b4039', '#4a2c2a');
    r(ctx, cx + 18, 146, 4, 2, '#f2be5c');
  }

  // --- Interactive Station 1: Espresso Coffee Machine ---
  const cof = STATION_RECTS.coffee;
  drawStationGlow(ctx, cof, 'coffee', stations.coffee, highlightStation, hoverStation, time);
  outlineBox(ctx, cof.x + 6, cof.y + 4, 42, 34, '#e6d3c7');
  outlineBox(ctx, cof.x + 10, cof.y + 8, 34, 12, '#f49bb4');
  // Pressure dial
  r(ctx, cof.x + 23, cof.y + 11, 8, 6, OUTLINE);
  r(ctx, cof.x + 24, cof.y + 12, 6, 4, '#fff6eb');
  r(ctx, cof.x + 27, cof.y + 12, 1, 3, '#c94c62');
  // Brew spout
  r(ctx, cof.x + 18, cof.y + 20, 18, 6, '#593c3a');
  r(ctx, cof.x + 24, cof.y + 26, 6, 4, '#3a2220');
  // Cup underneath when brewing / ready
  if (stations.coffee.stage !== 'idle') {
    outlineBox(ctx, cof.x + 20, cof.y + 29, 14, 10, '#fff6eb');
    if (stations.coffee.stage === 'brewing') {
      r(ctx, cof.x + 26, cof.y + 26, 2, 5, '#6b4039');
    }
    if (stations.coffee.stage === 'ready_to_finish' || stations.coffee.stage === 'ready') {
      r(ctx, cof.x + 22, cof.y + 30, 10, 2, '#8c584c');
    }
  }
  drawStationProgress(ctx, cof.x + 6, cof.y - 6, 42, stations.coffee, time);

  // --- Interactive Station 2: Tea Kettle & Steep Station ---
  const tea = STATION_RECTS.tea;
  drawStationGlow(ctx, tea, 'tea', stations.tea, highlightStation, hoverStation, time);
  // Warm burner pad
  outlineBox(ctx, tea.x + 8, tea.y + 31, 30, 7, '#4a3230');
  if (stations.tea.stage === 'brewing') {
    r(ctx, tea.x + 14, tea.y + 32, 18, 2, '#e87848');
  }
  // Enamel strawberry kettle
  outlineBox(ctx, tea.x + 10, tea.y + 12, 26, 20, '#f49bb4');
  r(ctx, tea.x + 12, tea.y + 14, 6, 12, '#ffd6e2');
  // Lid & knob
  r(ctx, tea.x + 15, tea.y + 9, 16, 4, OUTLINE);
  r(ctx, tea.x + 17, tea.y + 10, 12, 2, '#fff6eb');
  // Spout & curved handle
  r(ctx, tea.x + 4, tea.y + 18, 6, 5, OUTLINE);
  r(ctx, tea.x + 5, tea.y + 19, 5, 3, '#f49bb4');
  r(ctx, tea.x + 36, tea.y + 14, 5, 12, OUTLINE);
  r(ctx, tea.x + 36, tea.y + 16, 3, 8, '#ffd6e2');
  drawStationProgress(ctx, tea.x + 2, tea.y - 6, 42, stations.tea, time);

  // --- Interactive Station 3: Prep / Mixing Table ---
  const prep = STATION_RECTS.prep;
  drawStationGlow(ctx, prep, 'prep', stations.prep, highlightStation, hoverStation, time);
  // Flour sack & eggs
  outlineBox(ctx, prep.x + 4, prep.y + 6, 14, 16, '#fff4e4');
  r(ctx, prep.x + 7, prep.y + 10, 8, 6, '#e8ccb0');
  // Mixing bowl
  outlineBox(ctx, prep.x + 22, prep.y + 12, 22, 12, '#f49bb4');
  r(ctx, prep.x + 24, prep.y + 10, 18, 4, stations.prep.stage !== 'idle' ? '#fff3d6' : '#e6d3c7');
  // Whisk sticking up
  r(ctx, prep.x + 37, prep.y + 2, 2, 10, '#8c584c');
  // Little strawberry dish
  outlineBox(ctx, prep.x + 46, prep.y + 14, 10, 9, '#fff6eb');
  r(ctx, prep.x + 48, prep.y + 12, 3, 3, '#e85b7c');
  r(ctx, prep.x + 51, prep.y + 12, 3, 3, '#e85b7c');
  drawStationProgress(ctx, prep.x + 8, prep.y - 8, 42, stations.prep, time);

  // --- Interactive Station 4: Cozy Deck Oven ---
  const oven = STATION_RECTS.oven;
  drawStationGlow(ctx, oven, 'oven', stations.oven, highlightStation, hoverStation, time);
  outlineBox(ctx, oven.x + 4, oven.y + 4, 58, 46, '#f6e4d2');
  r(ctx, oven.x + 6, oven.y + 6, 54, 12, '#d98899'); // dusty rose control bar
  // Knobs
  for (let i = 0; i < 3; i++) {
    r(ctx, oven.x + 12 + i * 10, oven.y + 9, 5, 5, OUTLINE);
    r(ctx, oven.x + 13 + i * 10, oven.y + 10, 3, 3, '#fff6eb');
  }
  // Oven glass door window
  const ovenGlow =
    stations.oven.stage === 'burnt'
      ? '#4a3535'
      : stations.oven.stage === 'ready'
      ? '#f7b25e'
      : stations.oven.stage === 'brewing'
      ? '#eb8d44'
      : '#5e433f';
  outlineBox(ctx, oven.x + 10, oven.y + 22, 46, 22, ovenGlow);
  // Baking cupcake tray visible inside!
  if (stations.oven.stage !== 'idle') {
    r(ctx, oven.x + 14, oven.y + 38, 38, 3, '#4a2c2a');
    for (let i = 0; i < 3; i++) {
      const cx = oven.x + 18 + i * 12;
      const capColor =
        stations.oven.stage === 'burnt'
          ? '#2b2020'
          : stations.oven.stage === 'ready'
          ? '#f2be5c'
          : '#e6b88a';
      r(ctx, cx, oven.y + 32, 8, 6, capColor);
      r(ctx, cx + 1, oven.y + 30, 6, 3, stations.oven.stage === 'ready' ? '#fff6eb' : capColor);
    }
  }
  drawStationProgress(ctx, oven.x + 10, oven.y - 6, 46, stations.oven, time);

  // --- Interactive Station 5: Wooden Waste Bin ---
  const trash = STATION_RECTS.trash;
  drawStationGlow(ctx, trash, 'trash', stations.trash, highlightStation, hoverStation, time);
  outlineBox(ctx, trash.x + 4, trash.y + 10, 26, 28, '#6b4039');
  outlineBox(ctx, trash.x + 2, trash.y + 6, 30, 6, '#8c584c');
  r(ctx, trash.x + 11, trash.y + 15, 3, 18, '#4a2c2a');
  r(ctx, trash.x + 16, trash.y + 15, 3, 18, '#4a2c2a');
  r(ctx, trash.x + 21, trash.y + 15, 3, 18, '#4a2c2a');

  // 8. Front Service Counter & Glass Cake Display Case (below barista)
  // Wait — customers stand in front of counter at y=204, barista stands behind rear counter at y=166!
  // Let's draw a cozy lower wooden counter rail at y=170..186 so barista is behind the counter!
  // (This is drawn AFTER the barista in engine render order for true depth!)

  // 9. Cozy Potted Plants & Strawberry Cat Bed
  drawPottedPlant(ctx, 72, 166, time, 'monstera');
  drawPottedPlant(ctx, 434, 152, time, 'daisy');

  // Plush Ruffled Strawberry Cat Bed (right foreground corner)
  const bed = STATION_RECTS.catbed;
  drawStationGlow(ctx, bed, 'catbed', stations.catbed, highlightStation, hoverStation, time);
  outlineBox(ctx, bed.x + 2, bed.y + 8, 56, 30, '#e8789a');
  r(ctx, bed.x + 5, bed.y + 11, 50, 24, '#f49bb4');
  // Fluffy inner cushion
  outlineBox(ctx, bed.x + 10, bed.y + 14, 40, 18, '#fff2e6', '#c96f88');
  r(ctx, bed.x + 14, bed.y + 17, 32, 12, '#ffe0e9');
  // Little bow on front rim
  r(ctx, bed.x + 26, bed.y + 34, 8, 4, OUTLINE);
  r(ctx, bed.x + 27, bed.y + 35, 6, 2, '#ffd6e2');

  // 10. Diagonal Window Sunbeams (soft golden mood lighting!)
  ctx.save();
  ctx.globalAlpha = dayProgress > 0.85 ? 0.14 : 0.16;
  ctx.fillStyle = dayProgress > 0.78 ? '#ffbe9c' : '#fff5d6';
  ctx.beginPath();
  ctx.moveTo(79, 82);
  ctx.lineTo(160, 82);
  ctx.lineTo(250, 250);
  ctx.lineTo(118, 250);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawFrontCounter(ctx: CanvasRenderingContext2D): void {
  // Lower main service counter bar separating barista (y~166) and customers (y~204)
  outlineBox(ctx, 108, 172, 268, 24, '#9a6452');
  r(ctx, 110, 174, 264, 7, '#f8e6d4'); // creamy wood top
  r(ctx, 110, 181, 264, 2, '#d4b59e');
  // Wainscot paneling on front of counter
  for (let x = 114; x < 368; x += 28) {
    outlineBox(ctx, x, 184, 24, 9, '#7a4b3d', '#54322a');
  }

  // Glass Cake Display Case (right side of counter)
  outlineBox(ctx, 316, 152, 54, 26, '#e6f5fa');
  r(ctx, 318, 154, 50, 22, 'rgba(235, 250, 255, 0.88)');
  // Glass reflection diagonal stripe
  r(ctx, 322, 156, 3, 14, '#ffffff');
  r(ctx, 327, 156, 2, 10, '#ffffff');
  // Little pastries inside display!
  r(ctx, 318, 166, 50, 2, '#b0d0dc');
  drawRecipeIcon(ctx, 'cupcake', 321, 156, 0.72, 'ready', 0);
  drawRecipeIcon(ctx, 'cupcake', 336, 156, 0.72, 'ready', 0);
  drawRecipeIcon(ctx, 'cupcake', 351, 156, 0.72, 'ready', 0);
  // Second shelf mini cakes
  r(ctx, 322, 170, 9, 6, '#e86b92');
  r(ctx, 322, 169, 9, 2, '#fff6eb');
  r(ctx, 336, 170, 9, 6, '#c99375');
  r(ctx, 336, 169, 9, 2, '#fff6eb');
  r(ctx, 350, 170, 9, 6, '#f49bb4');
  r(ctx, 350, 169, 9, 2, '#fff6eb');

  // Vintage mint-cream Cash Register (left side of counter)
  outlineBox(ctx, 114, 158, 22, 18, '#a8cbb8');
  r(ctx, 116, 160, 18, 6, '#4a3a3c');
  r(ctx, 118, 161, 12, 3, '#c8f0d8');
  r(ctx, 116, 170, 18, 4, '#fff4e6');

  // Tiny flower vase in middle of counter
  outlineBox(ctx, 276, 164, 8, 10, '#fff6eb');
  r(ctx, 279, 159, 2, 5, '#6e966c');
  r(ctx, 277, 157, 3, 3, '#f49bb4');
  r(ctx, 280, 156, 3, 3, '#fff6eb');
  r(ctx, 279, 158, 2, 2, '#f2be5c');

  // Cozy Foreground Gingham Cafe Table framing bottom edge
  outlineBox(ctx, 0, 240, 118, 30, '#f49bb4');
  for (let gx = 0; gx < 118; gx += 12) {
    for (let gy = 242; gy < 270; gy += 12) {
      if (((gx / 12) + (gy / 12)) % 2 === 0) {
        r(ctx, gx, gy, 12, 12, '#fff2e6');
      }
    }
  }
  r(ctx, 0, 240, 118, 3, OUTLINE);
  // Cute coffee saucer resting on foreground table
  drawRecipeIcon(ctx, 'tea', 24, 240, 1.1, 'ready', 0);

  // Foreground potted sprout right corner
  drawPottedPlant(ctx, 446, 242, 0, 'daisy');
}

function drawPottedPlant(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  kind: 'monstera' | 'daisy'
): void {
  const sway = Math.round(Math.sin(time * 1.5 + x) * 0.6);
  // Terracotta pot
  outlineBox(ctx, x - 9, y, 18, 14, '#c97864');
  outlineBox(ctx, x - 11, y - 4, 22, 6, '#d98a76');
  // Leaves
  if (kind === 'monstera') {
    r(ctx, x - 10 + sway, y - 18, 8, 12, '#5e8260');
    r(ctx, x + 2 + sway, y - 20, 9, 14, '#709c72');
    r(ctx, x - 5 + sway, y - 26, 10, 18, '#8bb08a');
    r(ctx, x - 3 + sway, y - 22, 4, 2, '#b0cfa8');
  } else {
    r(ctx, x - 8 + sway, y - 14, 16, 10, '#6e966c');
    r(ctx, x - 5 + sway, y - 19, 10, 8, '#8bb08a');
    // Tiny cream daisies
    r(ctx, x - 6 + sway, y - 18, 4, 4, '#fff6eb');
    r(ctx, x - 5 + sway, y - 17, 2, 2, '#f2be5c');
    r(ctx, x + 2 + sway, y - 16, 4, 4, '#fff6eb');
    r(ctx, x + 3 + sway, y - 15, 2, 2, '#f2be5c');
  }
}

function drawStationGlow(
  ctx: CanvasRenderingContext2D,
  rect: { x: number; y: number; w: number; h: number },
  id: string,
  state: StationState,
  highlightId: string | null,
  hoverId: string | null,
  time: number
): void {
  const isTutorial = highlightId === id;
  const isReady = state.stage === 'ready' || state.stage === 'ready_to_finish';
  const isHover = hoverId === id;

  if (isTutorial || isReady) {
    const pulse = 0.55 + Math.sin(time * 8) * 0.35;
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = isReady ? '#ffe27a' : '#fff6a8';
    ctx.lineWidth = 2;
    ctx.strokeRect(rect.x - 1, rect.y - 1, rect.w + 2, rect.h + 2);
    ctx.restore();
  } else if (isHover) {
    ctx.save();
    ctx.strokeStyle = '#fff6eb';
    ctx.lineWidth = 2;
    ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
    ctx.restore();
  }
}

function drawStationProgress(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  state: StationState,
  time: number
): void {
  if (state.stage === 'idle') return;

  if (state.stage === 'brewing') {
    r(ctx, x, y, w, 6, OUTLINE);
    r(ctx, x + 1, y + 1, w - 2, 4, '#4a2c2a');
    const fw = Math.max(1, Math.round((w - 2) * state.progress));
    r(ctx, x + 1, y + 1, fw, 4, '#f2be5c');
  } else if (state.stage === 'ready_to_finish' || state.stage === 'ready') {
    const bounce = Math.round(Math.sin(time * 9) * 1.5);
    r(ctx, x + w / 2 - 5, y - 5 + bounce, 10, 10, OUTLINE);
    r(ctx, x + w / 2 - 4, y - 4 + bounce, 8, 8, '#ffe27a');
    r(ctx, x + w / 2 - 1, y - 3 + bounce, 2, 4, OUTLINE);
    r(ctx, x + w / 2 - 1, y + 2 + bounce, 2, 1, OUTLINE);
    // Show burn warning strip for oven cupcakes!
    if (state.id === 'oven' && state.burnProgress > 0.15) {
      r(ctx, x, y + 7, w, 4, OUTLINE);
      const bw = Math.max(1, Math.round((w - 2) * (1 - state.burnProgress)));
      r(ctx, x + 1, y + 8, bw, 2, state.burnProgress > 0.65 ? '#e0586d' : '#f2be5c');
    }
  } else if (state.stage === 'burnt') {
    r(ctx, x + w / 2 - 5, y - 4, 10, 8, OUTLINE);
    r(ctx, x + w / 2 - 4, y - 3, 8, 6, '#e0586d');
    r(ctx, x + w / 2 - 1, y - 2, 2, 4, '#fff6eb');
  }
}

export function drawParticles(
  ctx: CanvasRenderingContext2D,
  particles: Particle[],
  fontsReady = true
): void {
  particles.forEach((p) => {
    const alpha = Math.max(0, 1 - p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;

    if (p.type === 'heart') {
      drawPixelHeart(ctx, p.x, p.y, 1, p.color ?? '#f06e95');
    } else if (p.type === 'steam' || p.type === 'smoke') {
      r(ctx, p.x, p.y, 3, 3, p.color ?? '#fff8f2');
    } else if (p.type === 'bubble') {
      r(ctx, p.x, p.y, 4, 4, '#d9f2ff');
      r(ctx, p.x + 1, p.y + 1, 1, 1, '#ffffff');
    } else if (p.type === 'sparkle') {
      r(ctx, p.x, p.y - 2, 1, 5, p.color ?? '#ffe27a');
      r(ctx, p.x - 2, p.y, 5, 1, p.color ?? '#ffe27a');
    } else if (p.type === 'zzz') {
      // Pure crisp pixel z glyph (no Latin character leak in Arabic mode!)
      r(ctx, p.x, p.y, 4, 1, '#fff6eb');
      r(ctx, p.x + 2, p.y + 1, 2, 1, '#fff6eb');
      r(ctx, p.x + 1, p.y + 2, 2, 1, '#fff6eb');
      r(ctx, p.x, p.y + 3, 4, 1, '#fff6eb');
    } else if (p.type === 'coin' && p.text && fontsReady) {
      const hasArabic = /[\u0600-\u06FF]/.test(p.text);
      ctx.font = hasArabic ? '700 11px "Cairo", sans-serif' : '700 11px "Handjet", sans-serif';
      ctx.direction = hasArabic ? 'rtl' : 'ltr';
      if ('letterSpacing' in ctx) {
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
      }
      ctx.textAlign = 'center';
      ctx.fillStyle = OUTLINE;
      ctx.fillText(p.text, Math.round(p.x) + 1, Math.round(p.y) + 1);
      ctx.fillStyle = p.color ?? '#ffe27a';
      ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
    } else {
      r(ctx, p.x, p.y, 2, 2, p.color ?? '#f49bb4');
    }

    ctx.restore();
  });
}

// ---------- Soft Evening Tint Overlay ----------
export function drawLightingOverlay(
  ctx: CanvasRenderingContext2D,
  dayProgress: number,
  width = CANVAS_W,
  height = CANVAS_H
): void {
  if (dayProgress > 0.72) {
    const t = (dayProgress - 0.72) / 0.28;
    ctx.save();
    ctx.fillStyle = `rgba(182, 82, 98, ${t * 0.22})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }
}

// ---------- DEDICATED PORTRAIT MOBILE CAFE ROOM (270 x 380) ----------
export function drawPortraitCafeRoom(
  ctx: CanvasRenderingContext2D,
  dayProgress: number,
  time: number,
  stations: Record<'coffee' | 'tea' | 'prep' | 'oven' | 'trash' | 'catbed', StationState>,
  highlightStation: string | null,
  hoverStation: string | null
): void {
  // 1. Back Wall
  r(ctx, 0, 0, PORTRAIT_W, 152, '#f6e1dc');
  for (let x = 0; x < PORTRAIT_W; x += 14) {
    r(ctx, x, 0, 7, 102, '#efd3ce');
  }
  for (let x = 4; x < PORTRAIT_W; x += 22) {
    for (let y = 12; y < 94; y += 22) {
      r(ctx, x, y, 2, 2, '#e3bcc0');
      r(ctx, x + 1, y - 1, 2, 2, '#e3bcc0');
    }
  }

  // Wainscoting
  r(ctx, 0, 100, PORTRAIT_W, 56, '#c9938e');
  r(ctx, 0, 98, PORTRAIT_W, 4, OUTLINE);
  r(ctx, 0, 100, PORTRAIT_W, 2, '#ecd4c6');

  // 2. Wooden Floorboards covering lower cafe
  r(ctx, 0, 156, PORTRAIT_W, PORTRAIT_H - 156, '#b98268');
  for (let y = 156; y < PORTRAIT_H; y += 14) {
    r(ctx, 0, y, PORTRAIT_W, 1, '#8c5b48');
    const offset = ((y / 14) % 2) * 28;
    for (let x = offset; x < PORTRAIT_W; x += 56) {
      r(ctx, x, y, 1, 14, '#8c5b48');
    }
    r(ctx, 0, y + 2, PORTRAIT_W, 2, 'rgba(255,232,210,0.12)');
  }

  // 3. Sunlit Window (top left)
  const skyColor =
    dayProgress < 0.35
      ? '#ffd8bf'
      : dayProgress < 0.68
      ? '#a8d5e5'
      : dayProgress < 0.86
      ? '#f5c28e'
      : '#e8959d';
  const skyTop =
    dayProgress < 0.35
      ? '#fce8cf'
      : dayProgress < 0.68
      ? '#cfeaf4'
      : dayProgress < 0.86
      ? '#f7d5a8'
      : '#c97793';

  outlineBox(ctx, 10, 12, 82, 72, '#fff6eb');
  outlineBox(ctx, 15, 17, 72, 62, skyColor, '#8c5b48');
  r(ctx, 16, 18, 70, 26, skyTop);
  const cloudX = 18 + Math.floor((time * 4) % 44);
  r(ctx, cloudX, 28, 18, 6, '#fff8f2');
  r(ctx, cloudX + 4, 25, 10, 3, '#ffffff');
  r(ctx, 16, 66, 70, 12, '#d1b3b8');
  r(ctx, 50, 17, 3, 62, '#fff6eb');
  r(ctx, 15, 47, 72, 3, '#fff6eb');
  // Sheer curtains
  r(ctx, 10, 12, 12, 70, '#fff0e6');
  r(ctx, 80, 12, 12, 70, '#fff0e6');
  outlineBox(ctx, 6, 82, 90, 7, '#6b4039');
  outlineBox(ctx, 22, 72, 10, 10, '#c97864');
  r(ctx, 24, 65, 6, 7, '#7ca37a');
  r(ctx, 26, 63, 2, 2, '#f49bb4');

  // 4. Bakery Shelves (top right)
  outlineBox(ctx, 102, 12, 158, 76, '#6b4039');
  r(ctx, 106, 16, 150, 68, '#4d2c28');
  r(ctx, 106, 38, 150, 4, '#8c584c');
  r(ctx, 106, 62, 150, 4, '#8c584c');
  // Top jars & mugs
  for (let i = 0; i < 4; i++) {
    const jx = 112 + i * 16;
    outlineBox(ctx, jx, 25, 11, 13, '#e86b92');
    r(ctx, jx + 1, 24, 9, 3, '#fff6eb');
    r(ctx, jx + 2, 28, 3, 6, '#f7adc2');
  }
  for (let i = 0; i < 3; i++) {
    outlineBox(ctx, 184 + i * 22, 27, 13, 11, i % 2 === 0 ? '#fff6eb' : '#ffd6e2');
  }
  // Middle tins
  for (let i = 0; i < 5; i++) {
    const bx = 110 + i * 28;
    const fill = ['#d9a273', '#8bb08a', '#f49bb4', '#f2be5c', '#c997a8'][i];
    outlineBox(ctx, bx, 47, 20, 15, fill);
    r(ctx, bx + 2, 45, 16, 3, '#fff6eb');
  }
  // Bottom pastries
  for (let i = 0; i < 3; i++) {
    const px = 112 + i * 48;
    outlineBox(ctx, px, 70, 38, 12, '#a86b4c');
    r(ctx, px + 4, 67, 12, 5, '#e8b382');
    r(ctx, px + 20, 67, 12, 5, '#f49bb4');
  }
  // Trailing ivy vine
  for (let i = 0; i < 5; i++) {
    r(ctx, 256 - (i % 2) * 3, 16 + i * 7, 5, 5, i % 2 === 0 ? '#6e966c' : '#8bb08a');
  }

  // 5. Rear Machine Counter Spanning Full Width (big chunky touch targets!)
  outlineBox(ctx, 2, 134, PORTRAIT_W - 4, 42, '#8c584c');
  r(ctx, 4, 136, PORTRAIT_W - 8, 10, '#f6e4d2');
  r(ctx, 4, 146, PORTRAIT_W - 8, 2, '#d4b59e');
  for (let cx = 10; cx < 252; cx += 42) {
    outlineBox(ctx, cx, 152, 34, 20, '#6b4039', '#4a2c2a');
    r(ctx, cx + 15, 159, 4, 2, '#f2be5c');
  }

  // --- Coffee Machine (big portrait target) ---
  const cof = PORTRAIT_STATION_RECTS.coffee;
  drawStationGlow(ctx, cof, 'coffee', stations.coffee, highlightStation, hoverStation, time);
  outlineBox(ctx, cof.x + 6, cof.y + 8, 50, 42, '#e6d3c7');
  outlineBox(ctx, cof.x + 11, cof.y + 12, 40, 14, '#f49bb4');
  r(ctx, cof.x + 26, cof.y + 15, 10, 8, OUTLINE);
  r(ctx, cof.x + 27, cof.y + 16, 8, 6, '#fff6eb');
  r(ctx, cof.x + 31, cof.y + 16, 1, 4, '#c94c62');
  r(ctx, cof.x + 20, cof.y + 26, 22, 7, '#593c3a');
  r(ctx, cof.x + 27, cof.y + 33, 8, 4, '#3a2220');
  if (stations.coffee.stage !== 'idle') {
    outlineBox(ctx, cof.x + 22, cof.y + 36, 18, 12, '#fff6eb');
    if (stations.coffee.stage === 'brewing') {
      r(ctx, cof.x + 30, cof.y + 33, 2, 5, '#6b4039');
    }
    if (stations.coffee.stage === 'ready_to_finish' || stations.coffee.stage === 'ready') {
      r(ctx, cof.x + 24, cof.y + 37, 14, 3, '#8c584c');
    }
  }
  drawStationProgress(ctx, cof.x + 6, cof.y - 2, 50, stations.coffee, time);

  // --- Tea Kettle ---
  const tea = PORTRAIT_STATION_RECTS.tea;
  drawStationGlow(ctx, tea, 'tea', stations.tea, highlightStation, hoverStation, time);
  outlineBox(ctx, tea.x + 8, tea.y + 39, 40, 8, '#4a3230');
  if (stations.tea.stage === 'brewing') {
    r(ctx, tea.x + 15, tea.y + 40, 26, 3, '#e87848');
  }
  outlineBox(ctx, tea.x + 12, tea.y + 15, 32, 26, '#f49bb4');
  r(ctx, tea.x + 15, tea.y + 18, 7, 15, '#ffd6e2');
  r(ctx, tea.x + 18, tea.y + 11, 20, 5, OUTLINE);
  r(ctx, tea.x + 20, tea.y + 12, 16, 3, '#fff6eb');
  r(ctx, tea.x + 5, tea.y + 22, 7, 6, OUTLINE);
  r(ctx, tea.x + 6, tea.y + 23, 6, 4, '#f49bb4');
  r(ctx, tea.x + 44, tea.y + 18, 6, 15, OUTLINE);
  r(ctx, tea.x + 44, tea.y + 20, 4, 11, '#ffd6e2');
  drawStationProgress(ctx, tea.x + 4, tea.y - 4, 48, stations.tea, time);

  // --- Prep Table ---
  const prep = PORTRAIT_STATION_RECTS.prep;
  drawStationGlow(ctx, prep, 'prep', stations.prep, highlightStation, hoverStation, time);
  outlineBox(ctx, prep.x + 4, prep.y + 14, 16, 20, '#fff4e4');
  r(ctx, prep.x + 7, prep.y + 19, 10, 8, '#e8ccb0');
  outlineBox(ctx, prep.x + 22, prep.y + 18, 28, 16, '#f49bb4');
  r(ctx, prep.x + 24, prep.y + 15, 24, 5, stations.prep.stage !== 'idle' ? '#fff3d6' : '#e6d3c7');
  r(ctx, prep.x + 40, prep.y + 6, 3, 12, '#8c584c');
  outlineBox(ctx, prep.x + 48, prep.y + 24, 12, 10, '#fff6eb');
  r(ctx, prep.x + 50, prep.y + 21, 4, 4, '#e85b7c');
  r(ctx, prep.x + 54, prep.y + 21, 4, 4, '#e85b7c');
  drawStationProgress(ctx, prep.x + 6, prep.y - 6, 50, stations.prep, time);

  // --- Deck Oven ---
  const oven = PORTRAIT_STATION_RECTS.oven;
  drawStationGlow(ctx, oven, 'oven', stations.oven, highlightStation, hoverStation, time);
  outlineBox(ctx, oven.x + 4, oven.y + 8, 56, 52, '#f6e4d2');
  r(ctx, oven.x + 6, oven.y + 10, 52, 14, '#d98899');
  for (let i = 0; i < 3; i++) {
    r(ctx, oven.x + 12 + i * 11, oven.y + 14, 6, 6, OUTLINE);
    r(ctx, oven.x + 13 + i * 11, oven.y + 15, 4, 4, '#fff6eb');
  }
  const ovenGlow =
    stations.oven.stage === 'burnt'
      ? '#4a3535'
      : stations.oven.stage === 'ready'
      ? '#f7b25e'
      : stations.oven.stage === 'brewing'
      ? '#eb8d44'
      : '#5e433f';
  outlineBox(ctx, oven.x + 9, oven.y + 28, 46, 26, ovenGlow);
  if (stations.oven.stage !== 'idle') {
    r(ctx, oven.x + 13, oven.y + 47, 38, 3, '#4a2c2a');
    for (let i = 0; i < 3; i++) {
      const cx = oven.x + 16 + i * 12;
      const capColor =
        stations.oven.stage === 'burnt'
          ? '#2b2020'
          : stations.oven.stage === 'ready'
          ? '#f2be5c'
          : '#e6b88a';
      r(ctx, cx, oven.y + 39, 9, 8, capColor);
      r(ctx, cx + 1, oven.y + 36, 7, 4, stations.oven.stage === 'ready' ? '#fff6eb' : capColor);
    }
  }
  drawStationProgress(ctx, oven.x + 8, oven.y - 2, 48, stations.oven, time);

  // Soft welcome mat & potted plant near bottom left
  outlineBox(ctx, 8, 336, 66, 26, '#c97d8d', '#6b4039');
  r(ctx, 14, 342, 54, 14, '#e3a8b5');
  drawPottedPlant(ctx, 98, 354, time, 'monstera');
  drawPottedPlant(ctx, 146, 356, time, 'daisy');

  // Big plush Strawberry Cat Bed (bottom right)
  const bed = PORTRAIT_STATION_RECTS.catbed;
  drawStationGlow(ctx, bed, 'catbed', stations.catbed, highlightStation, hoverStation, time);
  outlineBox(ctx, bed.x + 2, bed.y + 8, 76, 42, '#e8789a');
  r(ctx, bed.x + 6, bed.y + 12, 68, 34, '#f49bb4');
  outlineBox(ctx, bed.x + 13, bed.y + 17, 54, 24, '#fff2e6', '#c96f88');
  r(ctx, bed.x + 18, bed.y + 21, 44, 16, '#ffe0e9');
  r(ctx, bed.x + 34, bed.y + 42, 12, 6, OUTLINE);
  r(ctx, bed.x + 36, bed.y + 44, 8, 3, '#ffd6e2');

  // Sunbeam
  ctx.save();
  ctx.globalAlpha = dayProgress > 0.85 ? 0.14 : 0.15;
  ctx.fillStyle = dayProgress > 0.78 ? '#ffbe9c' : '#fff5d6';
  ctx.beginPath();
  ctx.moveTo(15, 82);
  ctx.lineTo(86, 82);
  ctx.lineTo(175, 290);
  ctx.lineTo(50, 290);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawPortraitFrontCounter(
  ctx: CanvasRenderingContext2D,
  stations: Record<'coffee' | 'tea' | 'prep' | 'oven' | 'trash' | 'catbed', StationState>,
  highlightStation: string | null,
  hoverStation: string | null,
  time: number
): void {
  // Middle full-width service counter separating Barista (y~204) and Customers (y~298)
  outlineBox(ctx, 2, 224, PORTRAIT_W - 4, 26, '#9a6452');
  r(ctx, 4, 226, PORTRAIT_W - 8, 8, '#f8e6d4');
  r(ctx, 4, 234, PORTRAIT_W - 8, 2, '#d4b59e');
  for (let x = 8; x < PORTRAIT_W - 24; x += 32) {
    outlineBox(ctx, x, 238, 26, 9, '#7a4b3d', '#54322a');
  }

  // Waste bin tucked on left edge of counter
  const trash = PORTRAIT_STATION_RECTS.trash;
  drawStationGlow(ctx, trash, 'trash', stations.trash, highlightStation, hoverStation, time);
  outlineBox(ctx, trash.x + 5, trash.y + 10, 30, 30, '#6b4039');
  outlineBox(ctx, trash.x + 2, trash.y + 6, 36, 7, '#8c584c');
  r(ctx, trash.x + 12, trash.y + 16, 3, 18, '#4a2c2a');
  r(ctx, trash.x + 18, trash.y + 16, 3, 18, '#4a2c2a');
  r(ctx, trash.x + 24, trash.y + 16, 3, 18, '#4a2c2a');

  // Cash register
  outlineBox(ctx, 56, 206, 26, 22, '#a8cbb8');
  r(ctx, 58, 209, 22, 7, '#4a3a3c');
  r(ctx, 60, 210, 14, 4, '#c8f0d8');

  // Glass Cake Display Case (right side of middle counter)
  outlineBox(ctx, 198, 202, 66, 30, '#e6f5fa');
  r(ctx, 200, 204, 62, 26, 'rgba(235, 250, 255, 0.88)');
  r(ctx, 205, 206, 3, 16, '#ffffff');
  r(ctx, 210, 206, 2, 12, '#ffffff');
  r(ctx, 200, 218, 62, 2, '#b0d0dc');
  drawRecipeIcon(ctx, 'cupcake', 204, 204, 0.85, 'ready', 0);
  drawRecipeIcon(ctx, 'cupcake', 222, 204, 0.85, 'ready', 0);
  drawRecipeIcon(ctx, 'cupcake', 240, 204, 0.85, 'ready', 0);
  r(ctx, 206, 222, 11, 7, '#e86b92');
  r(ctx, 206, 221, 11, 2, '#fff6eb');
  r(ctx, 224, 222, 11, 7, '#c99375');
  r(ctx, 224, 221, 11, 2, '#fff6eb');
  r(ctx, 242, 222, 11, 7, '#f49bb4');
  r(ctx, 242, 221, 11, 2, '#fff6eb');
}
