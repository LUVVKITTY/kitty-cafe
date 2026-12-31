import { cafeAudio } from './audio';
import {
  CANVAS_H,
  CANVAS_W,
  CAT_BREEDS,
  CUSTOMER_ARCHETYPES,
  CUSTOMER_SLOTS,
  DAY_DURATION_SEC,
  PORTRAIT_CUSTOMER_SLOTS,
  PORTRAIT_H,
  PORTRAIT_STATION_RECTS,
  PORTRAIT_W,
  RECIPES,
  STATION_RECTS
} from './data';
import {
  drawCafeRoom,
  drawCatSprite,
  drawCustomerSprite,
  drawFrontCounter,
  drawGirlSprite,
  drawLightingOverlay,
  drawParticles,
  drawPortraitCafeRoom,
  drawPortraitFrontCounter
} from './pixelArt';
import {
  CatAction,
  CatMeters,
  CustomerEntity,
  DaySummary,
  GameConfig,
  HandItem,
  HudSnapshot,
  Particle,
  RecipeId,
  SceneLayoutMode,
  StationState,
  TutorialStepId
} from './types';

function pointInRect(
  px: number,
  py: number,
  rect: { x: number; y: number; w: number; h: number }
): boolean {
  return px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h;
}

export class KittyCafeEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: GameConfig;
  private onHudUpdate: (snapshot: HudSnapshot) => void;
  private onDayEnd: (summary: DaySummary, finalMeters: CatMeters, endCoins: number) => void;

  private rafId: number | null = null;
  private lastTs = 0;
  private time = 0;
  private hudEmitAccum = 0;

  private paused = false;
  private dayEnded = false;
  private dayTimeSec = 0;
  private coins = 0;

  // Daily ledger counters
  private todaySales = 0;
  private todayTips = 0;
  private todayCosts = 0;
  private todayWaste = 0;
  private customersServed = 0;
  private customersMissed = 0;
  private itemsWasted = 0;

  // Entities
  private girlX = 210;
  private girlY = 166;
  private girlTargetX = 210;
  private girlAction: 'idle' | 'walk' | 'work' | 'happy' = 'idle';
  private girlActionTimer = 0;
  private handItem: HandItem | null = null;

  private catX = 430;
  private catY = 200;
  private catTargetX = 430;
  private catTargetY = 200;
  private catFlip = false;
  private catAction: CatAction = 'idle';
  private catActionTimer = 0;
  private catWanderTimer = 4;
  private catMeters: CatMeters;

  private customers: CustomerEntity[] = [];
  private nextCustomerId = 1;
  private spawnTimer = 1.6;
  private particles: Particle[] = [];
  private particleAccum = 0;

  private stations: Record<'coffee' | 'tea' | 'prep' | 'oven' | 'trash' | 'catbed', StationState>;
  private hoverStation: string | null = null;

  private tutorialStep: TutorialStepId | null = null;
  private lastNotice: { key: string; arg?: string; seq: number } | null = null;
  private noticeSeq = 0;
  private fontsReady = false;
  private layoutMode: SceneLayoutMode = 'wide';

  // Event handler bindings
  private handlePointerDownBound: (e: PointerEvent) => void;
  private handlePointerMoveBound: (e: PointerEvent) => void;

  constructor(
    canvas: HTMLCanvasElement,
    config: GameConfig,
    onHudUpdate: (snapshot: HudSnapshot) => void,
    onDayEnd: (summary: DaySummary, finalMeters: CatMeters, endCoins: number) => void,
    initialLayout: SceneLayoutMode = 'wide'
  ) {
    this.canvas = canvas;
    this.layoutMode = initialLayout;
    this.canvas.width = this.getW();
    this.canvas.height = this.getH();
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context unavailable');
    this.ctx = context;
    this.ctx.imageSmoothingEnabled = false;
    this.applyLayoutPositions();

    if (typeof document !== 'undefined' && document.fonts) {
      Promise.allSettled([
        document.fonts.load('700 16px "Cairo"'),
        document.fonts.load('700 14px "Handjet"'),
        document.fonts.ready
      ]).then(() => {
        this.fontsReady = true;
        this.render();
      });
    } else {
      this.fontsReady = true;
    }

    this.config = config;
    this.coins = config.coins;
    this.catMeters = { ...config.catMeters };
    this.tutorialStep = config.tutorialActive ? 'welcome' : null;
    this.onHudUpdate = onHudUpdate;
    this.onDayEnd = onDayEnd;

    this.stations = {
      coffee: { id: 'coffee', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: RECIPES.coffee.prepSec, pulseTimer: 0 },
      tea: { id: 'tea', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: RECIPES.tea.prepSec, pulseTimer: 0 },
      prep: { id: 'prep', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: RECIPES.cupcake.prepSec, pulseTimer: 0 },
      oven: { id: 'oven', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: RECIPES.cupcake.bakeSec, pulseTimer: 0 },
      trash: { id: 'trash', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: 0, pulseTimer: 0 },
      catbed: { id: 'catbed', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: 0, pulseTimer: 0 }
    };

    this.handlePointerDownBound = this.handlePointerDown.bind(this);
    this.handlePointerMoveBound = this.handlePointerMove.bind(this);
    this.canvas.addEventListener('pointerdown', this.handlePointerDownBound);
    this.canvas.addEventListener('pointermove', this.handlePointerMoveBound);

    this.emitHud();
  }

  private getW(): number {
    return this.layoutMode === 'portrait' ? PORTRAIT_W : CANVAS_W;
  }

  private getH(): number {
    return this.layoutMode === 'portrait' ? PORTRAIT_H : CANVAS_H;
  }

  private getStations() {
    return this.layoutMode === 'portrait' ? PORTRAIT_STATION_RECTS : STATION_RECTS;
  }

  private getSlots() {
    return this.layoutMode === 'portrait' ? PORTRAIT_CUSTOMER_SLOTS : CUSTOMER_SLOTS;
  }

  private getBedPos() {
    return this.layoutMode === 'portrait' ? { x: 218, y: 344 } : { x: 430, y: 200 };
  }

  private applyLayoutPositions(): void {
    const isPortrait = this.layoutMode === 'portrait';
    const slots = this.getSlots();
    const bed = this.getBedPos();

    this.girlY = isPortrait ? 202 : 166;
    this.girlX = isPortrait ? 135 : 210;
    this.girlTargetX = this.girlX;

    this.catX = bed.x;
    this.catY = bed.y;
    this.catTargetX = bed.x;
    this.catTargetY = bed.y;

    this.customers.forEach((c) => {
      const slot = slots[c.slotIndex] ?? slots[0];
      c.targetX = slot.x;
      c.y = slot.y;
      if (c.state === 'waiting' || c.state === 'happy') {
        c.x = slot.x;
      }
    });
  }

  public setLayoutMode(next: SceneLayoutMode): void {
    if (this.layoutMode === next) return;
    this.layoutMode = next;
    this.canvas.width = this.getW();
    this.canvas.height = this.getH();
    this.ctx.imageSmoothingEnabled = false;
    this.applyLayoutPositions();
  }

  public start(): void {
    this.lastTs = performance.now();
    const tick = (ts: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
      this.lastTs = ts;
      this.update(dt);
      this.render();
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  public destroy(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.canvas.removeEventListener('pointerdown', this.handlePointerDownBound);
    this.canvas.removeEventListener('pointermove', this.handlePointerMoveBound);
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emitHud();
  }

  public advanceTutorialWelcome(): void {
    if (this.tutorialStep === 'welcome') {
      cafeAudio.click();
      this.tutorialStep = 'brew_coffee';
      this.spawnCustomer('coffee', 95);
      this.emitHud();
    }
  }

  public skipTutorial(): void {
    cafeAudio.click();
    this.tutorialStep = null;
    if (this.customers.length === 0) {
      this.spawnCustomer();
    }
    this.emitHud();
  }

  public discardHandItem(): void {
    if (!this.handItem) return;
    this.registerWaste(this.handItem.recipe);
    this.handItem = null;
    cafeAudio.trash();
    this.notify('noticeDiscard');
    this.emitHud();
  }

  public performCatCare(action: 'feed' | 'pet' | 'play' | 'bathe' | 'sleep'): void {
    if (this.dayEnded) return;
    cafeAudio.init();

    if (action === 'feed') {
      this.catAction = 'eat';
      this.catActionTimer = 3.2;
      this.catMeters.hunger = Math.min(100, this.catMeters.hunger + 30);
      this.catMeters.happiness = Math.min(100, this.catMeters.happiness + 8);
      cafeAudio.meow();
      this.spawnBurst(this.catX, this.catY - 16, 'heart', 3);
      this.notify('noticeCatHappy');
    } else if (action === 'pet') {
      this.catAction = 'pet';
      this.catActionTimer = 2.6;
      this.catMeters.happiness = Math.min(100, this.catMeters.happiness + 24);
      cafeAudio.purr();
      this.spawnBurst(this.catX, this.catY - 18, 'heart', 4);
      this.notify('noticeCatHappy');
    } else if (action === 'play') {
      this.catAction = 'play';
      this.catActionTimer = 3.4;
      this.catMeters.happiness = Math.min(100, this.catMeters.happiness + 28);
      this.catMeters.energy = Math.max(15, this.catMeters.energy - 8);
      cafeAudio.meow();
      this.spawnBurst(this.catX, this.catY - 16, 'sparkle', 5);
      this.notify('noticeCatHappy');
    } else if (action === 'bathe') {
      this.catAction = 'bathe';
      this.catActionTimer = 3.2;
      this.catMeters.cleanliness = Math.min(100, this.catMeters.cleanliness + 36);
      this.catMeters.happiness = Math.min(100, this.catMeters.happiness + 6);
      cafeAudio.bubble();
      this.spawnBurst(this.catX, this.catY - 12, 'bubble', 7);
      this.notify('noticeCatHappy');
    } else if (action === 'sleep') {
      const bed = this.getBedPos();
      this.catTargetX = bed.x;
      this.catTargetY = bed.y;
      this.catAction = 'sleep';
      this.catActionTimer = 6.5;
      this.catMeters.energy = Math.min(100, this.catMeters.energy + 38);
      cafeAudio.purr();
      this.spawnBurst(bed.x, bed.y - 18, 'zzz', 2);
      this.notify('noticeCatSleep');
    }

    if (this.tutorialStep === 'care_cat') {
      this.tutorialStep = 'prep_cupcake';
      if (this.customers.length < 2) {
        this.spawnCustomer('cupcake', 95);
      }
    }

    this.emitHud();
  }

  private notify(key: string, arg?: string): void {
    this.noticeSeq++;
    this.lastNotice = { key, arg, seq: this.noticeSeq };
  }

  private getBreed() {
    return CAT_BREEDS[this.config.cat.breed];
  }

  private registerWaste(recipe: RecipeId): void {
    const breed = this.getBreed();
    const wasteVal = Math.max(1, Math.round(RECIPES[recipe].cost * breed.wasteMultiplier));
    this.todayWaste += wasteVal;
    this.itemsWasted++;
    this.coins = Math.max(0, this.coins - wasteVal);
  }

  private toCanvasPoint(e: PointerEvent): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    const w = this.getW();
    const h = this.getH();
    const targetRatio = w / h;
    const rectRatio = rect.width / rect.height;

    let drawW = rect.width;
    let drawH = rect.height;
    let offsetX = 0;
    let offsetY = 0;

    if (rectRatio > targetRatio) {
      drawW = rect.height * targetRatio;
      offsetX = (rect.width - drawW) / 2;
    } else if (rectRatio < targetRatio) {
      drawH = rect.width / targetRatio;
      offsetY = (rect.height - drawH) / 2;
    }

    const x = ((e.clientX - rect.left - offsetX) / drawW) * w;
    const y = ((e.clientY - rect.top - offsetY) / drawH) * h;
    return { x, y };
  }

  private handlePointerMove(e: PointerEvent): void {
    const { x, y } = this.toCanvasPoint(e);
    let found: string | null = null;
    for (const [id, r] of Object.entries(this.getStations())) {
      if (pointInRect(x, y, r)) {
        found = id;
        break;
      }
    }
    this.hoverStation = found;
  }

  private handlePointerDown(e: PointerEvent): void {
    if (this.paused || this.dayEnded) return;
    cafeAudio.init();
    const { x, y } = this.toCanvasPoint(e);

    // Pause clicks during initial welcome overlay
    if (this.tutorialStep === 'welcome') {
      this.advanceTutorialWelcome();
      return;
    }

    // 1. Check customer serve click first (body OR speech bubble, scaled for portrait!)
    const isPortrait = this.layoutMode === 'portrait';
    const hitX = isPortrait ? 30 : 18;
    const hitTop = isPortrait ? 102 : 60;
    const hitBottom = isPortrait ? 28 : 18;
    for (const c of this.customers) {
      if (c.state !== 'waiting') continue;
      const hitCustomer = x >= c.x - hitX && x <= c.x + hitX && y >= c.y - hitTop && y <= c.y + hitBottom;
      if (hitCustomer) {
        this.tryServeCustomer(c);
        return;
      }
    }

    // 2. Check cat click (direct pet!)
    const catHit = isPortrait ? 30 : 18;
    if (x >= this.catX - catHit && x <= this.catX + catHit && y >= this.catY - catHit * 1.4 && y <= this.catY + catHit) {
      this.performCatCare('pet');
      return;
    }

    // 3. Check stations
    const rects = this.getStations();
    if (pointInRect(x, y, rects.coffee)) {
      this.interactBrewStation('coffee');
    } else if (pointInRect(x, y, rects.tea)) {
      this.interactBrewStation('tea');
    } else if (pointInRect(x, y, rects.prep)) {
      this.interactPrepStation();
    } else if (pointInRect(x, y, rects.oven)) {
      this.interactOvenStation();
    } else if (pointInRect(x, y, rects.trash)) {
      if (this.handItem) {
        this.girlTargetX = rects.trash.x + rects.trash.w / 2;
        this.discardHandItem();
      } else {
        cafeAudio.click();
      }
    } else if (pointInRect(x, y, rects.catbed)) {
      this.performCatCare('sleep');
    }
  }

  private interactBrewStation(id: 'coffee' | 'tea'): void {
    const st = this.stations[id];
    const recipe = RECIPES[id];
    const rect = this.getStations()[id];
    this.girlTargetX = rect.x + rect.w / 2;

    if (st.stage === 'idle') {
      const speedMult = this.getBreed().bakeSpeedMultiplier;
      st.recipe = id;
      st.stage = 'brewing';
      st.progress = 0;
      st.duration = recipe.prepSec / speedMult;
      this.todayCosts += recipe.cost;
      this.coins = Math.max(0, this.coins - recipe.cost);
      this.girlAction = 'work';
      this.girlActionTimer = 0.7;
      cafeAudio.brew();
      this.spawnBurst(rect.x + rect.w / 2, rect.y + 12, 'steam', 3);
    } else if (st.stage === 'ready_to_finish' || st.stage === 'ready') {
      if (this.handItem) {
        this.notify('noticeHandFull');
        cafeAudio.miss();
        return;
      }
      this.handItem = { recipe: id, stage: 'ready' };
      st.stage = 'idle';
      st.progress = 0;
      st.recipe = null;
      this.girlAction = 'happy';
      this.girlActionTimer = 0.5;
      cafeAudio.ding();
      this.spawnBurst(rect.x + rect.w / 2, rect.y + 10, 'sparkle', 3);
      if (this.tutorialStep === 'finish_coffee' && id === 'coffee') {
        this.tutorialStep = 'serve_coffee';
      }
    }
    this.emitHud();
  }

  private interactPrepStation(): void {
    const st = this.stations.prep;
    const recipe = RECIPES.cupcake;
    const rect = this.getStations().prep;
    this.girlTargetX = rect.x + rect.w / 2;

    if (st.stage === 'idle') {
      const speedMult = this.getBreed().bakeSpeedMultiplier;
      st.recipe = 'cupcake';
      st.stage = 'brewing';
      st.progress = 0;
      st.duration = recipe.prepSec / speedMult;
      this.todayCosts += recipe.cost;
      this.coins = Math.max(0, this.coins - recipe.cost);
      this.girlAction = 'work';
      this.girlActionTimer = 0.8;
      cafeAudio.brew();
      this.spawnBurst(rect.x + rect.w / 2, rect.y + 8, 'crumb', 4);
    } else if (st.stage === 'ready') {
      if (this.handItem) {
        this.notify('noticeHandFull');
        cafeAudio.miss();
        return;
      }
      this.handItem = { recipe: 'cupcake', stage: 'batter' };
      st.stage = 'idle';
      st.progress = 0;
      st.recipe = null;
      this.girlAction = 'happy';
      this.girlActionTimer = 0.45;
      cafeAudio.click();
    }
    this.emitHud();
  }

  private interactOvenStation(): void {
    const st = this.stations.oven;
    const recipe = RECIPES.cupcake;
    const rect = this.getStations().oven;
    this.girlTargetX = rect.x + rect.w / 2;

    if (st.stage === 'idle') {
      if (this.handItem && this.handItem.recipe === 'cupcake' && this.handItem.stage === 'batter') {
        const speedMult = this.getBreed().bakeSpeedMultiplier;
        this.handItem = null;
        st.recipe = 'cupcake';
        st.stage = 'brewing';
        st.progress = 0;
        st.burnProgress = 0;
        st.duration = recipe.bakeSec / speedMult;
        this.girlAction = 'work';
        this.girlActionTimer = 0.6;
        cafeAudio.brew();
      } else {
        this.notify('noticeMixFirst');
        cafeAudio.click();
      }
    } else if (st.stage === 'brewing') {
      this.notify('noticeOvenBusy');
      cafeAudio.click();
    } else if (st.stage === 'ready') {
      if (this.handItem) {
        this.notify('noticeHandFull');
        cafeAudio.miss();
        return;
      }
      this.handItem = { recipe: 'cupcake', stage: 'ready' };
      st.stage = 'idle';
      st.progress = 0;
      st.burnProgress = 0;
      st.recipe = null;
      this.girlAction = 'happy';
      this.girlActionTimer = 0.6;
      cafeAudio.ding();
      this.spawnBurst(rect.x + rect.w / 2, rect.y + 16, 'sparkle', 5);
    } else if (st.stage === 'burnt') {
      this.registerWaste('cupcake');
      st.stage = 'idle';
      st.progress = 0;
      st.burnProgress = 0;
      st.recipe = null;
      cafeAudio.trash();
      this.notify('noticeBurnt');
    }
    this.emitHud();
  }

  private tryServeCustomer(customer: CustomerEntity): void {
    this.girlTargetX = customer.x;

    if (!this.handItem) {
      cafeAudio.click();
      return;
    }
    if (this.handItem.stage === 'burnt') {
      this.notify('noticeBurnt');
      cafeAudio.miss();
      return;
    }
    if (this.handItem.stage !== 'ready' || this.handItem.recipe !== customer.order) {
      this.notify('noticeWrongOrder');
      cafeAudio.miss();
      return;
    }

    const recipe = RECIPES[customer.order];
    const breed = this.getBreed();
    const catMood =
      (this.catMeters.hunger + this.catMeters.happiness + this.catMeters.cleanliness + this.catMeters.energy) / 400;
    const tipBase = Math.round(recipe.baseTip * (0.4 + customer.patience * 0.8));
    const totalTip = Math.round(tipBase * breed.tipMultiplier * (0.85 + catMood * 0.45));

    this.todaySales += recipe.price;
    this.todayTips += totalTip;
    this.coins += recipe.price + totalTip;
    this.customersServed++;
    this.handItem = null;

    customer.state = 'happy';
    customer.leaveMood = 'happy';
    customer.animTimer = 0;

    this.girlAction = 'happy';
    this.girlActionTimer = 0.9;
    cafeAudio.serve();
    window.setTimeout(() => cafeAudio.coin(), 120);

    this.particles.push({
      x: customer.x,
      y: customer.y - 36,
      vx: 0,
      vy: -16,
      life: 0,
      maxLife: 1.4,
      type: 'coin',
      text: `+${recipe.price + totalTip}`
    });
    this.spawnBurst(customer.x, customer.y - 24, 'heart', 3);
    this.notify('noticeServed', String(recipe.price + totalTip));

    if (this.tutorialStep === 'serve_coffee') {
      this.tutorialStep = 'care_cat';
    } else if (this.tutorialStep === 'prep_cupcake' && customer.order === 'cupcake') {
      this.tutorialStep = 'done';
      window.setTimeout(() => {
        if (this.tutorialStep === 'done') {
          this.tutorialStep = null;
          this.emitHud();
        }
      }, 3600);
    }

    this.emitHud();
  }

  private spawnCustomer(forcedOrder?: RecipeId, forcedPatience?: number): void {
    const usedSlots = new Set(this.customers.filter((c) => c.state !== 'leaving').map((c) => c.slotIndex));
    const openSlot = [0, 1, 2].find((s) => !usedSlots.has(s));
    if (openSlot === undefined) return;

    const archetype = CUSTOMER_ARCHETYPES[Math.floor(Math.random() * CUSTOMER_ARCHETYPES.length)];
    const menu: RecipeId[] = ['coffee', 'tea', 'cupcake'];
    const order = forcedOrder ?? menu[Math.floor(Math.random() * menu.length)];
    const basePatience = forcedPatience ?? (this.config.day === 1 ? 58 : 48);
    const maxPatienceSec = basePatience * this.getBreed().patienceMultiplier;

    const slots = this.getSlots();
    this.customers.push({
      id: this.nextCustomerId++,
      archetype,
      slotIndex: openSlot,
      x: this.layoutMode === 'portrait' ? -18 : 42,
      y: slots[openSlot].y,
      targetX: slots[openSlot].x,
      state: 'entering',
      order,
      patience: 1,
      maxPatienceSec,
      animTimer: 0,
      bubblePop: 0,
      leaveMood: 'happy'
    });
    cafeAudio.click();
  }

  private spawnBurst(x: number, y: number, type: Particle['type'], count: number): void {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 16,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 18,
        vy: -14 - Math.random() * 14,
        life: 0,
        maxLife: 0.9 + Math.random() * 0.5,
        type
      });
    }
  }

  private update(dt: number): void {
    this.time += dt;
    if (this.paused || this.dayEnded) return;

    // Pause main clock only during initial welcome text so players can read calmly
    if (this.tutorialStep !== 'welcome') {
      this.dayTimeSec += dt;
    }

    // End of day check (4 minutes!)
    if (this.dayTimeSec >= DAY_DURATION_SEC) {
      this.finishDay();
      return;
    }

    const rects = this.getStations();

    // Update Stations
    (['coffee', 'tea', 'prep', 'oven'] as const).forEach((id) => {
      const st = this.stations[id];
      if (st.stage === 'brewing') {
        st.progress += dt / st.duration;
        if (st.progress >= 1) {
          st.progress = 1;
          st.stage = id === 'coffee' || id === 'tea' ? 'ready_to_finish' : 'ready';
          cafeAudio.ding();
          if (id === 'coffee' && this.tutorialStep === 'brew_coffee') {
            this.tutorialStep = 'finish_coffee';
            this.emitHud();
          }
        }
      } else if (id === 'oven' && st.stage === 'ready') {
        st.burnProgress += dt / RECIPES.cupcake.burnSec;
        if (st.burnProgress >= 1) {
          st.burnProgress = 1;
          st.stage = 'burnt';
          cafeAudio.miss();
          this.spawnBurst(rects.oven.x + rects.oven.w / 2, rects.oven.y + 18, 'smoke', 4);
        }
      }
    });

    // Gentle ambient steam/smoke particles
    this.particleAccum += dt;
    if (this.particleAccum >= 0.45) {
      this.particleAccum = 0;
      if (this.stations.coffee.stage === 'brewing' || this.stations.coffee.stage === 'ready_to_finish') {
        this.spawnBurst(rects.coffee.x + rects.coffee.w / 2, rects.coffee.y + 14, 'steam', 1);
      }
      if (this.stations.tea.stage === 'brewing' || this.stations.tea.stage === 'ready_to_finish') {
        this.spawnBurst(rects.tea.x + rects.tea.w / 2, rects.tea.y + 10, 'steam', 1);
      }
      if (this.stations.oven.stage === 'burnt') {
        this.spawnBurst(rects.oven.x + rects.oven.w / 2, rects.oven.y + 14, 'smoke', 1);
      }
      if (this.catAction === 'sleep') {
        this.spawnBurst(this.catX + 6, this.catY - 12, 'zzz', 1);
      }
    }

    // Girl movement
    const dxG = this.girlTargetX - this.girlX;
    if (Math.abs(dxG) > 2) {
      this.girlX += Math.sign(dxG) * Math.min(Math.abs(dxG), dt * 95);
      if (this.girlActionTimer <= 0) this.girlAction = 'walk';
    } else if (this.girlActionTimer <= 0) {
      this.girlAction = 'idle';
    }
    if (this.girlActionTimer > 0) this.girlActionTimer -= dt;

    // Cat cozy meters (gentle decay, minimum 10% so never sick or dies!)
    this.catMeters.hunger = Math.max(10, this.catMeters.hunger - dt * 0.35);
    this.catMeters.happiness = Math.max(10, this.catMeters.happiness - dt * 0.28);
    this.catMeters.cleanliness = Math.max(10, this.catMeters.cleanliness - dt * 0.22);
    if (this.catAction !== 'sleep') {
      this.catMeters.energy = Math.max(12, this.catMeters.energy - dt * 0.25);
    } else {
      this.catMeters.energy = Math.min(100, this.catMeters.energy + dt * 3.5);
    }

    // Cat autonomous movement & timers
    if (this.catActionTimer > 0) {
      this.catActionTimer -= dt;
      if (this.catActionTimer <= 0) {
        this.catAction = 'idle';
      }
    } else {
      this.catWanderTimer -= dt;
      if (this.catWanderTimer <= 0) {
        this.catWanderTimer = 5 + Math.random() * 5;
        if (this.layoutMode === 'portrait') {
          this.catTargetX = 165 + Math.random() * 64;
          this.catTargetY = 332 + Math.random() * 24;
        } else {
          this.catTargetX = 360 + Math.random() * 76;
          this.catTargetY = 198 + Math.random() * 34;
        }
      }
    }

    const dxC = this.catTargetX - this.catX;
    const dyC = this.catTargetY - this.catY;
    if (Math.abs(dxC) > 2 || Math.abs(dyC) > 2) {
      this.catFlip = dxC < -1;
      this.catX += dxC * Math.min(1, dt * 2.5);
      this.catY += dyC * Math.min(1, dt * 2.5);
      if (this.catAction === 'idle') this.catAction = 'walk';
    } else if (this.catAction === 'walk') {
      this.catAction = 'idle';
    }

    // Customer spawning & updates
    const activeCustomers = this.customers.filter((c) => c.state !== 'leaving').length;
    const tutorialActive =
      this.tutorialStep === 'welcome' ||
      this.tutorialStep === 'brew_coffee' ||
      this.tutorialStep === 'finish_coffee' ||
      this.tutorialStep === 'serve_coffee';

    if (!tutorialActive) {
      this.spawnTimer -= dt;
      const maxSlots = this.dayTimeSec > DAY_DURATION_SEC - 16 ? 0 : 3;
      if (this.spawnTimer <= 0 && activeCustomers < maxSlots) {
        this.spawnCustomer();
        this.spawnTimer = this.config.day === 1 ? 10.5 : 8.2;
      }
    }

    this.customers.forEach((c) => {
      c.animTimer += dt;
      if (c.state === 'entering') {
        const d = c.targetX - c.x;
        c.x += Math.sign(d) * Math.min(Math.abs(d), dt * 66);
        if (Math.abs(d) < 2) {
          c.x = c.targetX;
          c.state = 'waiting';
        }
      } else if (c.state === 'waiting') {
        c.bubblePop = Math.min(1, c.bubblePop + dt * 5);
        // Slow down patience drain during tutorial so player learns peacefully
        const drainRate = tutorialActive ? 0.18 : 1;
        c.patience -= (dt / c.maxPatienceSec) * drainRate;
        if (c.patience <= 0) {
          c.patience = 0;
          c.state = 'leaving';
          c.leaveMood = 'sad';
          c.animTimer = 0;
          this.customersMissed++;
          cafeAudio.miss();
        }
      } else if (c.state === 'happy') {
        if (c.animTimer > 0.85) {
          c.state = 'leaving';
          c.animTimer = 0;
        }
      } else if (c.state === 'leaving') {
        c.x -= dt * 78;
      }
    });
    this.customers = this.customers.filter((c) => c.x > -24);

    // Update particles
    this.particles.forEach((p) => {
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    });
    this.particles = this.particles.filter((p) => p.life < p.maxLife);

    // Emit HUD snapshot ~8x per second
    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.12) {
      this.hudEmitAccum = 0;
      this.emitHud();
    }
  }

  private render(): void {
    const w = this.getW();
    const h = this.getH();
    const isPortrait = this.layoutMode === 'portrait';
    const dayProgress = Math.min(1, this.dayTimeSec / DAY_DURATION_SEC);
    const highlight =
      this.tutorialStep === 'brew_coffee' || this.tutorialStep === 'finish_coffee'
        ? 'coffee'
        : this.tutorialStep === 'prep_cupcake'
        ? 'prep'
        : null;

    this.ctx.clearRect(0, 0, w, h);

    if (isPortrait) {
      drawPortraitCafeRoom(this.ctx, dayProgress, this.time, this.stations, highlight, this.hoverStation);
      drawGirlSprite(
        this.ctx,
        this.girlX,
        this.girlY,
        this.config.girl,
        2.0,
        this.time,
        this.girlAction,
        this.handItem
      );
      drawPortraitFrontCounter(this.ctx, this.stations, highlight, this.hoverStation, this.time);
      this.customers.forEach((c) => {
        drawCustomerSprite(this.ctx, c, this.time, 1.9, 1.55);
      });
      drawCatSprite(
        this.ctx,
        this.catX,
        this.catY,
        this.config.cat.breed,
        this.catAction,
        this.time,
        2.05,
        this.catFlip
      );
    } else {
      drawCafeRoom(this.ctx, dayProgress, this.time, this.stations, highlight, this.hoverStation);
      drawGirlSprite(
        this.ctx,
        this.girlX,
        this.girlY,
        this.config.girl,
        1.15,
        this.time,
        this.girlAction,
        this.handItem
      );
      drawFrontCounter(this.ctx);
      this.customers.forEach((c) => {
        drawCustomerSprite(this.ctx, c, this.time, 1, 1);
      });
      drawCatSprite(
        this.ctx,
        this.catX,
        this.catY,
        this.config.cat.breed,
        this.catAction,
        this.time,
        1.18,
        this.catFlip
      );
    }

    drawParticles(this.ctx, this.particles, this.fontsReady);
    drawLightingOverlay(this.ctx, dayProgress, w, h);
  }

  private finishDay(): void {
    this.dayEnded = true;
    const avgMood =
      (this.catMeters.hunger + this.catMeters.happiness + this.catMeters.cleanliness + this.catMeters.energy) / 4;
    const catMoodBonus = avgMood >= 75 ? 18 : avgMood >= 55 ? 10 : 4;
    this.coins += catMoodBonus;

    const netProfit = this.todaySales + this.todayTips + catMoodBonus - this.todayCosts - this.todayWaste;
    let stars: 1 | 2 | 3 = 1;
    if (this.customersServed >= 7 && netProfit >= 45 && this.customersMissed <= 1) {
      stars = 3;
    } else if (this.customersServed >= 4 && netProfit >= 15) {
      stars = 2;
    }

    const summary: DaySummary = {
      day: this.config.day,
      sales: this.todaySales,
      tips: this.todayTips,
      catMoodBonus,
      ingredientCosts: this.todayCosts,
      wasteCost: this.todayWaste,
      netProfit,
      customersServed: this.customersServed,
      customersMissed: this.customersMissed,
      itemsWasted: this.itemsWasted,
      stars
    };

    cafeAudio.starFanfare(stars);
    this.onDayEnd(summary, { ...this.catMeters }, this.coins);
  }

  private emitHud(): void {
    this.onHudUpdate({
      day: this.config.day,
      dayTimeSec: this.dayTimeSec,
      dayDurationSec: DAY_DURATION_SEC,
      coins: this.coins,
      todaySales: this.todaySales,
      todayTips: this.todayTips,
      todayCosts: this.todayCosts,
      todayWaste: this.todayWaste,
      customersServed: this.customersServed,
      customersMissed: this.customersMissed,
      handItem: this.handItem ? { ...this.handItem } : null,
      catMeters: { ...this.catMeters },
      catAction: this.catAction,
      tutorialStep: this.tutorialStep,
      paused: this.paused,
      lastNotice: this.lastNotice,
      activeStations: {
        coffee: { ...this.stations.coffee },
        tea: { ...this.stations.tea },
        prep: { ...this.stations.prep },
        oven: { ...this.stations.oven }
      },
      waitingCount: this.customers.filter((c) => c.state === 'waiting').length
    });
  }
}
