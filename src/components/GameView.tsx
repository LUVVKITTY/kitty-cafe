import { useEffect, useRef, useState } from 'react';
import { BookOpen, Cat, Pause, Trash2, Volume2, VolumeX, X } from 'lucide-react';
import { PORTRAIT_H, PORTRAIT_W, CANVAS_H, CANVAS_W } from '../game/data';
import { KittyCafeEngine } from '../game/engine';
import { Dictionary } from '../game/i18n';
import {
  AudioSettings,
  CatConfig,
  CatMeters,
  DaySummary,
  GirlCustomization,
  HudSnapshot,
  SceneLayoutMode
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

type ViewportLayout = 'portrait' | 'compact-landscape' | 'desktop';

function detectViewport(): ViewportLayout {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w < 700 && h > w) return 'portrait';
  if (h < 520 && w >= h) return 'compact-landscape';
  return 'desktop';
}

function formatClock(
  dayTimeSec: number,
  dayDurationSec: number,
  t: Dictionary
): { clock: string; period: string; suffix: string } {
  const progress = Math.min(1, dayTimeSec / dayDurationSec);
  const totalMinutes = 8 * 60 + Math.floor(progress * 12 * 60); // 08:00 -> 20:00
  const hrs24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const hrs12 = ((hrs24 + 11) % 12) + 1;
  const suffix = hrs24 >= 12 ? t.timePm : t.timeAm;
  const period =
    progress < 0.32 ? t.morning : progress < 0.65 ? t.noon : progress < 0.85 ? t.afternoon : t.sunset;
  return {
    clock: `${hrs12}:${mins.toString().padStart(2, '0')}`,
    period,
    suffix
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
  const [showCatDrawer, setShowCatDrawer] = useState(false);
  const [visibleNotice, setVisibleNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const [viewport, setViewport] = useState<ViewportLayout>(() => detectViewport());

  const isMobile = viewport !== 'desktop';
  const sceneMode: SceneLayoutMode = viewport === 'portrait' ? 'portrait' : 'wide';
  const sceneAspect = sceneMode === 'portrait' ? `${PORTRAIT_W} / ${PORTRAIT_H}` : `${CANVAS_W} / ${CANVAS_H}`;

  useEffect(() => {
    const onResize = () => setViewport(detectViewport());
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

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
      onDayEnd,
      sceneMode
    );
    engineRef.current = engine;
    engine.start();

    return () => {
      engine.destroy();
      engineRef.current = null;
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
    // Mount engine once per day session; layout switches live via setLayoutMode
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day]);

  useEffect(() => {
    engineRef.current?.setLayoutMode(sceneMode);
  }, [sceneMode]);

  useEffect(() => {
    engineRef.current?.setPaused(showPause || pausedExternal);
  }, [showPause, pausedExternal]);

  useEffect(() => {
    if (!hud?.lastNotice) return;
    const map = t as unknown as Record<string, string>;
    const baseText = map[hud.lastNotice.key] ?? '';
    const text = hud.lastNotice.arg ? `${baseText}\u2066${hud.lastNotice.arg}\u2069` : baseText;
    setVisibleNotice(text);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setVisibleNotice(null), 2200);
  }, [hud?.lastNotice?.seq, t]);

  const togglePause = () => {
    const next = !showPause;
    setShowPause(next);
    engineRef.current?.setPaused(next || pausedExternal);
  };

  const clockInfo = hud
    ? formatClock(hud.dayTimeSec, hud.dayDurationSec, t)
    : { clock: '8:00', period: t.morning, suffix: t.timeAm };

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

  const handleCatCare = (action: 'feed' | 'pet' | 'play' | 'bathe' | 'sleep') => {
    engineRef.current?.performCatCare(action);
  };

  return (
    <div
      className={`w-full h-full flex flex-col justify-between overflow-hidden safe-area-pad ${
        viewport === 'compact-landscape' ? 'gap-1' : 'gap-1.5 sm:gap-2'
      }`}
    >
      {/* Top Bar — ultra-thin in compact landscape, clean compact in portrait, unchanged on desktop */}
      <header
        className={`pixel-panel-cocoa flex items-center justify-between gap-1.5 sm:gap-2 shrink-0 ${
          viewport === 'compact-landscape'
            ? 'px-2 py-0.5'
            : viewport === 'portrait'
            ? 'px-2 py-1'
            : 'px-4 py-1.5'
        }`}
      >
        <div
          className={`flex items-center gap-1.5 sm:gap-4 font-bold tabular-nums min-w-0 ${
            viewport === 'compact-landscape'
              ? 'text-base'
              : viewport === 'portrait'
              ? 'text-base'
              : 'text-xl'
          }`}
        >
          <span className="whitespace-nowrap">
            {t.dayLabel} {hud?.day ?? day}
          </span>
          <span aria-hidden="true" className="opacity-50">·</span>
          <span className="whitespace-nowrap text-[#ffe29e]">
            {clockInfo.period}{' '}
            <span dir="ltr" className="inline-block tabular-nums">{clockInfo.clock}</span>{' '}
            {clockInfo.suffix}
          </span>
          <span aria-hidden="true" className="opacity-50">·</span>
          <span className="whitespace-nowrap text-[#ffd6e2]">
            {hud?.coins ?? coins} {viewport === 'portrait' ? '' : t.coinsLabel}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onOpenRecipes}
            className={`pixel-btn pixel-btn-cream ${
              viewport === 'compact-landscape'
                ? 'px-2 py-0.5 min-w-[44px] min-h-[34px] text-sm'
                : viewport === 'portrait'
                ? 'touch-target px-2 text-base'
                : 'px-3 py-1 text-base'
            }`}
            title={t.recipes}
            aria-label={t.recipes}
          >
            <BookOpen className="w-4 h-4" />
            {viewport === 'desktop' && <span className="hidden md:inline">{t.recipes}</span>}
          </button>

          <button
            onClick={onOpenAudio}
            className={`pixel-btn pixel-btn-cream ${
              viewport === 'compact-landscape'
                ? 'px-2 py-0.5 min-w-[44px] min-h-[34px]'
                : viewport === 'portrait'
                ? 'touch-target px-2'
                : 'px-2 py-1'
            }`}
            aria-label={t.audio}
          >
            {audioSettings.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onToggleLanguage}
            lang={t.languageLabel === 'EN' ? 'en' : 'ar'}
            dir={t.languageLabel === 'EN' ? 'ltr' : 'rtl'}
            className={`pixel-btn pixel-btn-honey ${
              viewport === 'compact-landscape'
                ? 'px-2 py-0.5 min-w-[44px] min-h-[34px] text-sm'
                : viewport === 'portrait'
                ? 'touch-target px-2 text-base'
                : 'px-2.5 py-1 text-base'
            }`}
          >
            {t.languageLabel}
          </button>

          <button
            onClick={togglePause}
            className={`pixel-btn pixel-btn-pink ${
              viewport === 'compact-landscape'
                ? 'px-2 py-0.5 min-w-[44px] min-h-[34px]'
                : viewport === 'portrait'
                ? 'touch-target px-2'
                : 'px-3 py-1'
            }`}
            aria-label={t.pause}
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Game Stage — fills ALL remaining height on both portrait & landscape mobile */}
      <main className="relative flex-1 min-h-0 flex flex-col items-center justify-center overflow-hidden">
        {/* Tutorial strip stacked neatly above canvas on portrait so it never hides stations */}
        {viewport === 'portrait' && tutorialText && !showPause && (
          <div className="w-full pixel-panel px-2.5 py-1.5 mb-1 flex items-center justify-between gap-2 shrink-0">
            <div className="flex-1 min-w-0">
              <div className="text-xs font-extrabold text-[#e86b92]">{t.tutorialTitle}</div>
              <p className="text-base font-bold text-[#2d1818] leading-snug">
                {tutorialText}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {hud?.tutorialStep === 'welcome' && (
                <button
                  onClick={() => engineRef.current?.advanceTutorialWelcome()}
                  className="pixel-btn pixel-btn-berry touch-target px-2.5 text-sm"
                >
                  {t.tutorialGotIt}
                </button>
              )}
              {hud?.tutorialStep !== 'done' && (
                <button
                  onClick={() => engineRef.current?.skipTutorial()}
                  className="pixel-btn pixel-btn-cream touch-target px-2 text-sm"
                >
                  {t.tutorialSkip}
                </button>
              )}
            </div>
          </div>
        )}

        <div
          className="relative flex-1 min-h-0 w-full flex items-center justify-center"
        >
          <canvas
            ref={canvasRef}
            className="pixelated max-w-full max-h-full block border-4 border-[#2d1818] shadow-[0_6px_0_0_rgba(20,10,10,0.55)] bg-[#3a2021] cursor-pointer touch-manipulation"
            style={{
              aspectRatio: sceneAspect,
              width: viewport === 'portrait' ? '100%' : 'auto',
              height: viewport === 'portrait' ? 'auto' : '100%',
              maxWidth: viewport === 'desktop' ? '1120px' : '100%',
              maxHeight: '100%'
            }}
          />

          {/* Compact Landscape: floating Hand/Order pill + floating Cat Button (never pushes canvas off screen!) */}
          {viewport === 'compact-landscape' && (
            <>
              <div className="absolute bottom-1.5 start-1.5 z-20 flex items-center gap-1.5 pixel-panel px-2 py-1 max-w-[200px]">
                <div className="w-8 h-8 bg-[#fffaf2] border-2 border-[#2d1818] flex items-center justify-center shrink-0">
                  {hud?.handItem ? (
                    <RecipeIconCanvas recipe={hud.handItem.recipe} stage={hud.handItem.stage} size={26} />
                  ) : (
                    <span className="text-base text-[#b09686]">·</span>
                  )}
                </div>
                <div className="text-sm font-extrabold text-[#2d1818] truncate leading-tight">
                  {handLabel}
                </div>
                {hud?.handItem && (
                  <button
                    onClick={() => engineRef.current?.discardHandItem()}
                    className="pixel-btn pixel-btn-rose p-1 min-w-[36px] min-h-[36px]"
                    aria-label={t.stationTrash}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                onClick={() => setShowCatDrawer((v) => !v)}
                className="absolute bottom-1.5 end-1.5 z-20 pixel-btn pixel-btn-pink touch-target px-3 py-1.5 text-base"
                aria-label={t.catButton}
              >
                <Cat className="w-5 h-5" />
                <span>{cat.name}</span>
              </button>
            </>
          )}

          {/* Desktop / Landscape Tutorial Overlay */}
          {viewport !== 'portrait' && tutorialText && !showPause && (
            <div
              className={`absolute top-2 z-20 pixel-panel flex flex-row items-center gap-2 ${
                viewport === 'compact-landscape'
                  ? 'inset-x-2 max-w-md mx-auto px-2.5 py-1.5'
                  : 'max-w-lg mx-auto p-3 animate-tutorial-bounce'
              }`}
            >
              <div className="flex-1 text-start min-w-0">
                <div className="text-xs sm:text-sm font-extrabold text-[#e86b92]">{t.tutorialTitle}</div>
                <p className="text-sm sm:text-lg font-bold text-[#2d1818] leading-snug">
                  {tutorialText}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {hud?.tutorialStep === 'welcome' && (
                  <button
                    onClick={() => engineRef.current?.advanceTutorialWelcome()}
                    className="pixel-btn pixel-btn-berry px-2.5 py-1 min-h-[36px] text-sm sm:text-base"
                  >
                    {t.tutorialGotIt}
                  </button>
                )}
                {hud?.tutorialStep !== 'done' && (
                  <button
                    onClick={() => engineRef.current?.skipTutorial()}
                    className="pixel-btn pixel-btn-cream px-2 py-1 min-h-[36px] text-sm sm:text-base"
                  >
                    {t.tutorialSkip}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Subtle action feedback toast */}
          {visibleNotice && (
            <div
              className={`absolute inset-x-0 flex justify-center pointer-events-none z-20 ${
                viewport === 'compact-landscape' ? 'bottom-12' : 'bottom-2'
              }`}
            >
              <div className="pixel-panel-cocoa px-3 py-1 text-base sm:text-lg font-bold">
                {visibleNotice}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Portrait Mobile Compact Bottom Bar: Current Hand + Floating Cat Button (Cat meters/buttons stay hidden behind button!) */}
      {viewport === 'portrait' && (
        <footer className="pixel-panel px-2.5 py-1.5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="w-11 h-11 bg-[#fffaf2] border-2 border-[#2d1818] flex items-center justify-center shrink-0">
              {hud?.handItem ? (
                <RecipeIconCanvas recipe={hud.handItem.recipe} stage={hud.handItem.stage} size={34} />
              ) : (
                <span className="text-xl text-[#b09686]">·</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-lg font-extrabold text-[#2d1818] truncate leading-tight">
                {handLabel}
              </div>
              <div className="text-xs font-bold text-[#8c584c] truncate">
                {girl.name} · {cat.name}
              </div>
            </div>
            {hud?.handItem && (
              <button
                onClick={() => engineRef.current?.discardHandItem()}
                className="pixel-btn pixel-btn-rose touch-target p-2"
                title={t.stationTrash}
                aria-label={t.stationTrash}
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>

          <button
            onClick={() => setShowCatDrawer((v) => !v)}
            className="pixel-btn pixel-btn-pink touch-target px-3.5 text-lg shrink-0"
            aria-label={t.catButton}
          >
            <Cat className="w-5 h-5" />
            <span>{t.catButton}</span>
          </button>
        </footer>
      )}

      {/* Desktop Original Full Bottom Tray + Cat Care Bar (UNCHANGED!) */}
      {viewport === 'desktop' && (
        <footer className="pixel-panel px-3 py-2 flex flex-row items-center justify-between gap-2 shrink-0">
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

          <div className="grid grid-cols-4 gap-2 flex-1 max-w-md">
            {meterRows.map((m) => (
              <div key={m.label} className="flex flex-col">
                <div className="flex justify-between text-sm font-bold text-[#4a2c2a] leading-none mb-0.5">
                  <span className="truncate">{m.label}</span>
                  <span className="tabular-nums">{m.value}</span>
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

          <div className="grid grid-cols-5 gap-1.5 shrink-0">
            <button onClick={() => handleCatCare('feed')} className="pixel-btn pixel-btn-honey px-2.5 py-1.5 text-base">
              {t.careFeed}
            </button>
            <button onClick={() => handleCatCare('pet')} className="pixel-btn pixel-btn-pink px-2.5 py-1.5 text-base">
              {t.carePet}
            </button>
            <button onClick={() => handleCatCare('play')} className="pixel-btn pixel-btn-berry px-2.5 py-1.5 text-base">
              {t.carePlay}
            </button>
            <button onClick={() => handleCatCare('bathe')} className="pixel-btn pixel-btn-cream px-2.5 py-1.5 text-base">
              {t.careBathe}
            </button>
            <button onClick={() => handleCatCare('sleep')} className="pixel-btn pixel-btn-sage px-2.5 py-1.5 text-base">
              {t.careSleep}
            </button>
          </div>
        </footer>
      )}

      {/* Mobile Cat Care Popup Drawer (portrait & compact landscape) */}
      {isMobile && showCatDrawer && (
        <div
          className="fixed inset-0 z-30 bg-[#2d1818]/45 flex items-end sm:items-center justify-center p-2 safe-area-pad"
          onClick={() => setShowCatDrawer(false)}
        >
          <div
            className="w-full max-w-md max-h-[88dvh] overflow-y-auto pixel-panel p-3.5 animate-ledger-open"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-[#e6ccb2]">
              <div className="flex items-center gap-2">
                <Cat className="w-5 h-5 text-[#e86b92]" />
                <span className="text-2xl font-extrabold text-[#2d1818]">{cat.name}</span>
              </div>
              <button
                onClick={() => setShowCatDrawer(false)}
                className="pixel-btn pixel-btn-berry touch-target px-2.5"
                aria-label={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
              {meterRows.map((m) => (
                <div key={m.label} className="pixel-inset p-2">
                  <div className="flex justify-between text-base font-bold text-[#4a2c2a] mb-1">
                    <span>{m.label}</span>
                    <span dir="ltr" className="tabular-nums">{m.value}%</span>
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

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              <button onClick={() => handleCatCare('feed')} className="pixel-btn pixel-btn-honey touch-target text-lg">
                {t.careFeed}
              </button>
              <button onClick={() => handleCatCare('pet')} className="pixel-btn pixel-btn-pink touch-target text-lg">
                {t.carePet}
              </button>
              <button onClick={() => handleCatCare('play')} className="pixel-btn pixel-btn-berry touch-target text-lg">
                {t.carePlay}
              </button>
              <button onClick={() => handleCatCare('bathe')} className="pixel-btn pixel-btn-cream touch-target text-lg">
                {t.careBathe}
              </button>
              <button onClick={() => handleCatCare('sleep')} className="pixel-btn pixel-btn-sage touch-target text-lg">
                {t.careSleep}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pause Overlay (scrollable & fits landscape 844x300 cleanly!) */}
      {showPause && (
        <div className="fixed inset-0 z-40 bg-[#2d1818]/65 flex items-center justify-center p-3 safe-area-pad overflow-y-auto">
          <div className="w-full max-w-xs max-h-[92dvh] overflow-y-auto pixel-panel p-4 text-center space-y-2.5 animate-ledger-open my-auto">
            <h2 className="text-3xl font-extrabold text-[#2d1818]">{t.pausedTitle}</h2>
            <button onClick={togglePause} className="pixel-btn pixel-btn-berry touch-target w-full text-xl">
              {t.resume}
            </button>
            <button onClick={onRestartDay} className="pixel-btn pixel-btn-pink touch-target w-full text-lg">
              {t.restartDay}
            </button>
            <button onClick={onOpenRecipes} className="pixel-btn pixel-btn-cream touch-target w-full text-lg">
              {t.recipes}
            </button>
            <button onClick={onMainMenu} className="pixel-btn pixel-btn-cocoa touch-target w-full text-lg">
              {t.mainMenu}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
