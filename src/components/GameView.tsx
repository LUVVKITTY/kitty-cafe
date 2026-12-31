import { useEffect, useRef, useState } from 'react';
import { BookOpen, Pause, Trash2, Volume2, VolumeX } from 'lucide-react';
import { KittyCafeEngine } from '../game/engine';
import { Dictionary } from '../game/i18n';
import {
  AudioSettings,
  CatConfig,
  CatMeters,
  DaySummary,
  GirlCustomization,
  HudSnapshot
} from '../game/types';
import { RecipeIconCanvas } from './PixelPreview';

interface Props {
  t: Dictionary;
  girl: GirlCustomization;
  cat: CatConfig;
  initialMeters: CatMeters;
  day: number;
  coins: number;
  tutorialActive: boolean;
  audioSettings: AudioSettings;
  pausedExternal?: boolean;
  onDayEnd: (summary: DaySummary, finalMeters: CatMeters, endCoins: number) => void;
  onOpenRecipes: () => void;
  onOpenAudio: () => void;
  onToggleLanguage: () => void;
  onRestartDay: () => void;
  onMainMenu: () => void;
}

function formatClock(dayTimeSec: number, dayDurationSec: number, t: Dictionary): { clock: string; period: string } {
  const progress = Math.min(1, dayTimeSec / dayDurationSec);
  const totalMinutes = 8 * 60 + Math.floor(progress * 12 * 60); // 08:00 AM -> 08:00 PM
  const hrs24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const hrs12 = ((hrs24 + 11) % 12) + 1;
  const suffix = hrs24 >= 12 ? 'PM' : 'AM';
  const period =
    progress < 0.32 ? t.morning : progress < 0.65 ? t.noon : progress < 0.85 ? t.afternoon : t.sunset;
  return {
    clock: `${hrs12}:${mins.toString().padStart(2, '0')} ${suffix}`,
    period
  };
}

export function GameView({
  t,
  girl,
  cat,
  initialMeters,
  day,
  coins,
  tutorialActive,
  audioSettings,
  pausedExternal = false,
  onDayEnd,
  onOpenRecipes,
  onOpenAudio,
  onToggleLanguage,
  onRestartDay,
  onMainMenu
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<KittyCafeEngine | null>(null);
  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [showPause, setShowPause] = useState(false);
  const [visibleNotice, setVisibleNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new KittyCafeEngine(
      canvas,
      {
        girl,
        cat,
        catMeters: initialMeters,
        day,
        coins,
        tutorialActive
      },
      (snapshot) => setHud(snapshot),
      onDayEnd
    );
    engineRef.current = engine;
    engine.start();

    return () => {
      engine.destroy();
      engineRef.current = null;
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
    // Run once per mounted day session
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day]);

  useEffect(() => {
    engineRef.current?.setPaused(showPause || pausedExternal);
  }, [showPause, pausedExternal]);

  useEffect(() => {
    if (!hud?.lastNotice) return;
    const map = t as unknown as Record<string, string>;
    const baseText = map[hud.lastNotice.key] ?? '';
    const text = hud.lastNotice.arg ? `${baseText}${hud.lastNotice.arg}` : baseText;
    setVisibleNotice(text);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setVisibleNotice(null), 2200);
  }, [hud?.lastNotice?.seq, t]);

  const togglePause = () => {
    const next = !showPause;
    setShowPause(next);
    engineRef.current?.setPaused(next);
  };

  const clockInfo = hud
    ? formatClock(hud.dayTimeSec, hud.dayDurationSec, t)
    : { clock: '8:00 AM', period: t.morning };

  const tutorialText = (() => {
    if (!hud?.tutorialStep) return null;
    switch (hud.tutorialStep) {
      case 'welcome': return t.tutWelcome;
      case 'brew_coffee': return t.tutBrewCoffee;
      case 'finish_coffee': return t.tutFinishCoffee;
      case 'serve_coffee': return t.tutServeCoffee;
      case 'care_cat': return t.tutCareCat;
      case 'prep_cupcake': return t.tutPrepCupcake;
      case 'done': return t.tutDone;
    }
  })();

  const handLabel = (() => {
    if (!hud?.handItem) return t.handEmpty;
    if (hud.handItem.stage === 'burnt') return t.handBurnt;
    if (hud.handItem.stage === 'batter') return t.handBatter;
    return hud.handItem.recipe === 'coffee'
      ? t.recipeCoffee
      : hud.handItem.recipe === 'tea'
      ? t.recipeTea
      : t.recipeCupcake;
  })();

  const meterRows = hud
    ? [
        { label: t.meterHunger, value: Math.round(hud.catMeters.hunger), color: '#e89566' },
        { label: t.meterHappy, value: Math.round(hud.catMeters.happiness), color: '#f06e95' },
        { label: t.meterClean, value: Math.round(hud.catMeters.cleanliness), color: '#79b8cf' },
        { label: t.meterEnergy, value: Math.round(hud.catMeters.energy), color: '#8bb08a' }
      ]
    : [];

  return (
    <div className="w-full h-full flex flex-col justify-between p-1.5 sm:p-3 gap-1.5 sm:gap-2 overflow-hidden">
      {/* Top Compact Pixel HUD */}
      <header className="pixel-panel-cocoa px-2.5 sm:px-4 py-1.5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 sm:gap-4 text-base sm:text-xl font-bold tabular-nums min-w-0">
          <span className="whitespace-nowrap">
            {t.dayLabel} {hud?.day ?? day}
          </span>
          <span aria-hidden="true" className="opacity-50">·</span>
          <span className="whitespace-nowrap text-[#ffe29e]">
            {clockInfo.period} {clockInfo.clock}
          </span>
          <span aria-hidden="true" className="opacity-50 hidden sm:inline">·</span>
          <span className="whitespace-nowrap text-[#ffd6e2] hidden sm:inline">
            {hud?.coins ?? coins} {t.coinsLabel}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onOpenRecipes}
            className="pixel-btn pixel-btn-cream px-2 sm:px-3 py-1 text-sm sm:text-base"
            title={t.recipes}
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden md:inline">{t.recipes}</span>
          </button>

          <button
            onClick={onOpenAudio}
            className="pixel-btn pixel-btn-cream px-2 py-1 text-sm sm:text-base"
            aria-label={t.audio}
          >
            {audioSettings.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onToggleLanguage}
            className="pixel-btn pixel-btn-honey px-2 py-1 text-sm sm:text-base"
          >
            {t.languageLabel}
          </button>

          <button
            onClick={togglePause}
            className="pixel-btn pixel-btn-pink px-2 sm:px-3 py-1 text-sm sm:text-base"
            aria-label={t.pause}
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Game Canvas Stage */}
      <main className="relative flex-1 min-h-0 flex items-center justify-center">
        <div
          className="relative max-w-full max-h-full flex items-center justify-center"
          style={{ aspectRatio: '16 / 9', width: 'min(100%, 1120px, calc((100vh - 180px) * 16 / 9))' }}
        >
          <canvas
            ref={canvasRef}
            className="pixelated w-full h-full block border-4 border-[#2d1818] shadow-[0_6px_0_0_rgba(20,10,10,0.55)] bg-[#3a2021] cursor-pointer touch-manipulation"
          />

          {/* Mobile compact coin badge inside corner */}
          <div className="sm:hidden absolute top-2 start-2 pixel-panel px-2 py-0.5 text-base font-extrabold tabular-nums pointer-events-none">
            {hud?.coins ?? coins} {t.coinsLabel}
          </div>

          {/* Tutorial Banner */}
          {tutorialText && !showPause && (
            <div className="absolute top-2 sm:top-3 inset-x-2 sm:inset-x-auto sm:max-w-lg mx-auto z-20 pixel-panel p-2.5 sm:p-3 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 animate-tutorial-bounce">
              <div className="flex-1 text-center sm:text-start">
                <div className="text-sm font-extrabold text-[#e86b92]">{t.tutorialTitle}</div>
                <p className="text-base sm:text-lg font-bold text-[#2d1818] leading-snug">
                  {tutorialText}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {hud?.tutorialStep === 'welcome' && (
                  <button
                    onClick={() => engineRef.current?.advanceTutorialWelcome()}
                    className="pixel-btn pixel-btn-berry px-3 py-1 text-base"
                  >
                    {t.tutorialGotIt}
                  </button>
                )}
                {hud?.tutorialStep !== 'done' && (
                  <button
                    onClick={() => engineRef.current?.skipTutorial()}
                    className="pixel-btn pixel-btn-cream px-2.5 py-1 text-base"
                  >
                    {t.tutorialSkip}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Subtle action feedback toast */}
          {visibleNotice && (
            <div className="absolute bottom-2 inset-x-0 flex justify-center pointer-events-none z-20">
              <div className="pixel-panel-cocoa px-3 py-1 text-lg font-bold">
                {visibleNotice}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Compact Tray + Cat Care Bar */}
      <footer className="pixel-panel px-2.5 sm:px-3 py-2 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 shrink-0">
        {/* Hand / Active Order Slot */}
        <div className="flex items-center gap-2 pixel-inset px-2.5 py-1.5 min-w-[165px]">
          <div className="w-9 h-9 bg-[#fffaf2] border-2 border-[#2d1818] flex items-center justify-center shrink-0">
            {hud?.handItem ? (
              <RecipeIconCanvas
                recipe={hud.handItem.recipe}
                stage={hud.handItem.stage}
                size={30}
              />
            ) : (
              <span className="text-lg text-[#b09686]">·</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-base font-extrabold text-[#2d1818] truncate">
              {handLabel}
            </div>
            <div className="text-xs font-bold text-[#8c584c] truncate">
              {girl.name} · {cat.name}
            </div>
          </div>
          {hud?.handItem && (
            <button
              onClick={() => engineRef.current?.discardHandItem()}
              className="pixel-btn pixel-btn-rose p-1.5"
              title={t.stationTrash}
              aria-label={t.stationTrash}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 4 Simple Cat Meters */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2 flex-1 max-w-md">
          {meterRows.map((m) => (
            <div key={m.label} className="flex flex-col">
              <div className="flex justify-between text-xs sm:text-sm font-bold text-[#4a2c2a] leading-none mb-0.5">
                <span className="truncate">{m.label}</span>
                <span className="tabular-nums hidden sm:inline">{m.value}</span>
              </div>
              <div className="h-3 bg-[#e6ccb2] border-2 border-[#2d1818] p-[1px]">
                <div
                  className="h-full transition-all duration-200"
                  style={{ width: `${m.value}%`, backgroundColor: m.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* 5 Cozy Cat Care Buttons */}
        <div className="grid grid-cols-5 gap-1 sm:gap-1.5 shrink-0">
          <button
            onClick={() => engineRef.current?.performCatCare('feed')}
            className="pixel-btn pixel-btn-honey px-1.5 sm:px-2.5 py-1.5 text-sm sm:text-base"
          >
            {t.careFeed}
          </button>
          <button
            onClick={() => engineRef.current?.performCatCare('pet')}
            className="pixel-btn pixel-btn-pink px-1.5 sm:px-2.5 py-1.5 text-sm sm:text-base"
          >
            {t.carePet}
          </button>
          <button
            onClick={() => engineRef.current?.performCatCare('play')}
            className="pixel-btn pixel-btn-berry px-1.5 sm:px-2.5 py-1.5 text-sm sm:text-base"
          >
            {t.carePlay}
          </button>
          <button
            onClick={() => engineRef.current?.performCatCare('bathe')}
            className="pixel-btn pixel-btn-cream px-1.5 sm:px-2.5 py-1.5 text-sm sm:text-base"
          >
            {t.careBathe}
          </button>
          <button
            onClick={() => engineRef.current?.performCatCare('sleep')}
            className="pixel-btn pixel-btn-sage px-1.5 sm:px-2.5 py-1.5 text-sm sm:text-base"
          >
            {t.careSleep}
          </button>
        </div>
      </footer>

      {/* Pause Overlay */}
      {showPause && (
        <div className="fixed inset-0 z-40 bg-[#2d1818]/65 flex items-center justify-center p-4">
          <div className="w-full max-w-xs pixel-panel p-5 text-center space-y-3 animate-ledger-open">
            <h2 className="text-4xl font-extrabold text-[#2d1818]">{t.pausedTitle}</h2>
            <button onClick={togglePause} className="pixel-btn pixel-btn-berry w-full py-2 text-2xl">
              {t.resume}
            </button>
            <button onClick={onRestartDay} className="pixel-btn pixel-btn-pink w-full py-2 text-xl">
              {t.restartDay}
            </button>
            <button onClick={onOpenRecipes} className="pixel-btn pixel-btn-cream w-full py-2 text-xl">
              {t.recipes}
            </button>
            <button onClick={onMainMenu} className="pixel-btn pixel-btn-cocoa w-full py-2 text-xl">
              {t.mainMenu}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
