import { Volume2, VolumeX } from 'lucide-react';
import { Dictionary } from '../game/i18n';
import { SaveData } from '../game/types';
import { AmbientCafeBackdrop } from './PixelPreview';

interface Props {
  t: Dictionary;
  save: SaveData;
  hasExistingSave: boolean;
  onStartNew: () => void;
  onContinue: () => void;
  onToggleLanguage: () => void;
  onOpenAudio: () => void;
}

export function TitleScreen({
  t,
  save,
  hasExistingSave,
  onStartNew,
  onContinue,
  onToggleLanguage,
  onOpenAudio
}: Props) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-y-auto safe-area-pad">
      {/* Live animated pixel cafe room behind title card */}
      <div className="fixed inset-0 pointer-events-none">
        <AmbientCafeBackdrop girl={save.girl} catBreed={save.cat.breed} />
        <div className="absolute inset-0 bg-[#2d1818]/35" />
      </div>

      {/* Top quick utility buttons */}
      <div className="fixed top-0 inset-x-0 safe-top safe-sides flex items-center justify-between z-20 pointer-events-none">
        <button
          onClick={onOpenAudio}
          className="pixel-btn pixel-btn-cream touch-target px-3 py-1.5 text-lg pointer-events-auto"
          aria-label={t.audio}
        >
          {save.audio.muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          <span>{t.audio}</span>
        </button>

        <button
          onClick={onToggleLanguage}
          lang={t.languageLabel === 'EN' ? 'en' : 'ar'}
          dir={t.languageLabel === 'EN' ? 'ltr' : 'rtl'}
          className="pixel-btn pixel-btn-honey touch-target px-4 py-1.5 text-lg pointer-events-auto"
        >
          {t.languageLabel}
        </button>
      </div>

      {/* Main centered pixel title plaque */}
      <div className="relative z-10 w-full max-w-md mx-2 my-auto pixel-panel p-4 sm:p-8 text-center animate-ledger-open mt-14 sm:mt-auto">
        <div className="inline-block pixel-panel-rose px-3 py-0.5 mb-2 text-sm sm:text-base font-bold text-[#4a2c2a]">
          {t.phaseNote}
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-[#2d1818] leading-none mb-1.5 animate-pixel-float">
          {t.title}
        </h1>
        <p className="text-lg sm:text-xl text-[#6b4039] font-semibold mb-4 sm:mb-6">
          {t.subtitle}
        </p>

        <div className="flex flex-col gap-2.5">
          {hasExistingSave && (
            <button
              onClick={onContinue}
              className="pixel-btn pixel-btn-berry touch-target w-full py-2.5 text-xl sm:text-2xl"
            >
              <span>{t.continueGame}</span>
              <span>{save.day}</span>
            </button>
          )}

          <button
            onClick={onStartNew}
            className={`pixel-btn ${hasExistingSave ? 'pixel-btn-pink' : 'pixel-btn-berry'} touch-target w-full py-2.5 text-xl sm:text-2xl`}
          >
            {t.startNew}
          </button>
        </div>

        {hasExistingSave && (
          <div className="mt-4 pt-2.5 border-t-2 border-[#e6ccb2] flex flex-wrap items-center justify-center gap-3 text-base sm:text-lg font-semibold text-[#6b4039] tabular-nums">
            <span>{t.dayLabel} {save.day}</span>
            <span aria-hidden="true">·</span>
            <span>{save.coins} {t.coinsLabel}</span>
            <span aria-hidden="true">·</span>
            <span>★ {save.totalStars}</span>
          </div>
        )}
      </div>
    </div>
  );
}
