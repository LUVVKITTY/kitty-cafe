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
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Live animated pixel cafe room behind title card */}
      <div className="absolute inset-0">
        <AmbientCafeBackdrop girl={save.girl} catBreed={save.cat.breed} />
        <div className="absolute inset-0 bg-[#2d1818]/35" />
      </div>

      {/* Top quick utility buttons */}
      <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20">
        <button
          onClick={onOpenAudio}
          className="pixel-btn pixel-btn-cream px-3 py-2 text-lg"
          aria-label={t.audio}
        >
          {save.audio.muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          <span>{t.audio}</span>
        </button>

        <button
          onClick={onToggleLanguage}
          className="pixel-btn pixel-btn-honey px-4 py-2 text-lg"
        >
          {t.languageLabel}
        </button>
      </div>

      {/* Main centered pixel title plaque */}
      <div className="relative z-10 w-full max-w-md mx-4 pixel-panel p-6 sm:p-8 text-center animate-ledger-open">
        <div className="inline-block pixel-panel-rose px-4 py-1 mb-3 text-base font-bold text-[#4a2c2a]">
          {t.phaseNote}
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold text-[#2d1818] leading-none mb-2 animate-pixel-float">
          {t.title}
        </h1>
        <p className="text-xl text-[#6b4039] font-semibold mb-6">
          {t.subtitle}
        </p>

        <div className="flex flex-col gap-3">
          {hasExistingSave && (
            <button
              onClick={onContinue}
              className="pixel-btn pixel-btn-berry w-full py-3 text-2xl"
            >
              <span>{t.continueGame}</span>
              <span>{save.day}</span>
            </button>
          )}

          <button
            onClick={onStartNew}
            className={`pixel-btn ${hasExistingSave ? 'pixel-btn-pink' : 'pixel-btn-berry'} w-full py-3 text-2xl`}
          >
            {t.startNew}
          </button>
        </div>

        {hasExistingSave && (
          <div className="mt-5 pt-3 border-t-2 border-[#e6ccb2] flex items-center justify-center gap-4 text-lg font-semibold text-[#6b4039] tabular-nums">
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
