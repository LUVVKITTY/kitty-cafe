import { Volume2, VolumeX } from 'lucide-react';
import { Dictionary } from '../game/i18n';
import { AudioSettings } from '../game/types';

interface Props {
  t: Dictionary;
  settings: AudioSettings;
  onChange: (next: AudioSettings) => void;
  onClose: () => void;
}

export function AudioControlsModal({ t, settings, onChange, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 bg-[#2d1818]/55 flex items-center justify-center p-3 safe-area-pad overflow-y-auto">
      <div className="w-full max-w-sm max-h-[92dvh] overflow-y-auto pixel-panel p-4 sm:p-5 animate-ledger-open my-auto">
        <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-[#e6ccb2]">
          <h3 className="text-3xl font-extrabold text-[#2d1818]">{t.audio}</h3>
          <button onClick={onClose} className="pixel-btn pixel-btn-berry touch-target px-3 py-1 text-lg">
            {t.close}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xl font-bold text-[#4a2c2a] mb-1 tabular-nums">
              <span>{t.musicVolume}</span>
              <span>{Math.round(settings.musicVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.musicVolume}
              onChange={(e) =>
                onChange({ ...settings, musicVolume: Number(e.target.value), muted: false })
              }
              className="pixel-range"
            />
          </div>

          <div>
            <div className="flex justify-between text-xl font-bold text-[#4a2c2a] mb-1 tabular-nums">
              <span>{t.sfxVolume}</span>
              <span>{Math.round(settings.sfxVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.sfxVolume}
              onChange={(e) =>
                onChange({ ...settings, sfxVolume: Number(e.target.value), muted: false })
              }
              className="pixel-range"
            />
          </div>

          <button
            onClick={() => onChange({ ...settings, muted: !settings.muted })}
            className={`pixel-btn w-full py-2 text-xl ${
              settings.muted ? 'pixel-btn-sage' : 'pixel-btn-rose'
            }`}
          >
            {settings.muted ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            <span>{settings.muted ? t.unmuteAll : t.muteAll}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
