import { useEffect, useRef } from 'react';
import { CANVAS_H, CANVAS_W, RECIPES } from '../game/data';
import {
  drawCafeRoom,
  drawCatSprite,
  drawFrontCounter,
  drawGirlSprite,
  drawRecipeIcon
} from '../game/pixelArt';
import { CatAction, CatBreedId, GirlCustomization, RecipeId, StationState } from '../game/types';

export function GirlPreviewCanvas({
  girl,
  width = 144,
  height = 160
}: {
  girl: GirlCustomization;
  width?: number;
  height?: number;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Cozy studio pastel backdrop with pixel rug
      ctx.fillStyle = '#fae6e8';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#f2d3d8';
      for (let x = 0; x < canvas.width; x += 8) {
        ctx.fillRect(x, 0, 4, 48);
      }
      ctx.fillStyle = '#e6c2b0';
      ctx.fillRect(0, 52, canvas.width, canvas.height - 52);
      // Little strawberry rug oval
      ctx.fillStyle = '#e88ca6';
      ctx.fillRect(10, 56, canvas.width - 20, 14);
      ctx.fillStyle = '#ffd6e2';
      ctx.fillRect(14, 58, canvas.width - 28, 10);

      drawGirlSprite(ctx, canvas.width / 2, 50, girl, 2, t, 'idle', null, true);
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [girl]);

  return (
    <canvas
      ref={ref}
      width={72}
      height={80}
      style={{ width, height }}
      className="pixelated pixel-inset block mx-auto"
    />
  );
}

export function CatPreviewCanvas({
  breed,
  action = 'idle',
  size = 84
}: {
  breed: CatBreedId;
  action?: CatAction;
  size?: number;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#fff2e6';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Little cushion under cat
      ctx.fillStyle = '#f4c7d2';
      ctx.fillRect(6, 36, 44, 12);
      ctx.fillStyle = '#ffe4ec';
      ctx.fillRect(10, 38, 36, 8);
      drawCatSprite(ctx, 28, 34, breed, action, t, 1.5);
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [breed, action]);

  return (
    <canvas
      ref={ref}
      width={56}
      height={52}
      style={{ width: size, height: Math.round(size * 0.92) }}
      className="pixelated border-2 border-[#2d1818] block mx-auto"
    />
  );
}

export function RecipeIconCanvas({
  recipe,
  stage = 'ready',
  size = 40
}: {
  recipe: RecipeId;
  stage?: 'batter' | 'ready' | 'burnt';
  size?: number;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 16, 16);
    drawRecipeIcon(ctx, recipe, 0, 0, 1, stage, 0);
  }, [recipe, stage]);

  return (
    <canvas
      ref={ref}
      width={16}
      height={16}
      style={{ width: size, height: size }}
      className="pixelated block shrink-0"
    />
  );
}

export function AmbientCafeBackdrop({
  girl,
  catBreed
}: {
  girl: GirlCustomization;
  catBreed: CatBreedId;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const emptyStations: Record<'coffee' | 'tea' | 'prep' | 'oven' | 'trash' | 'catbed', StationState> = {
      coffee: { id: 'coffee', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: RECIPES.coffee.prepSec, pulseTimer: 0 },
      tea: { id: 'tea', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: RECIPES.tea.prepSec, pulseTimer: 0 },
      prep: { id: 'prep', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: RECIPES.cupcake.prepSec, pulseTimer: 0 },
      oven: { id: 'oven', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: RECIPES.cupcake.bakeSec, pulseTimer: 0 },
      trash: { id: 'trash', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: 0, pulseTimer: 0 },
      catbed: { id: 'catbed', recipe: null, stage: 'idle', progress: 0, burnProgress: 0, duration: 0, pulseTimer: 0 }
    };

    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      drawCafeRoom(ctx, 0.25, t, emptyStations, null, null);
      drawGirlSprite(ctx, 215, 166, girl, 1.15, t, 'idle', null);
      drawFrontCounter(ctx);
      drawCatSprite(ctx, 430, 200, catBreed, 'happy', t, 1.2);
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [girl, catBreed]);

  return (
    <canvas
      ref={ref}
      width={CANVAS_W}
      height={CANVAS_H}
      className="pixelated w-full h-full object-cover"
    />
  );
}
