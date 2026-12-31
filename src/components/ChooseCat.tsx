import { Dictionary } from '../game/i18n';
import { CatBreedId, CatConfig } from '../game/types';
import { CatPreviewCanvas } from './PixelPreview';

interface Props {
  t: Dictionary;
  cat: CatConfig;
  onChange: (next: CatConfig) => void;
  onBack: () => void;
  onOpenCafe: () => void;
}

const BREED_ORDER: CatBreedId[] = ['orange', 'black', 'white', 'tabby'];

export function ChooseCat({ t, cat, onChange, onBack, onOpenCafe }: Props) {
  const breedMeta: Record<CatBreedId, { label: string; perk: string }> = {
    orange: { label: t.catOrangeName, perk: t.catOrangePerk },
    black: { label: t.catBlackName, perk: t.catBlackPerk },
    white: { label: t.catWhiteName, perk: t.catWhitePerk },
    tabby: { label: t.catTabbyName, perk: t.catTabbyPerk }
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto safe-area-pad">
      <div className="w-full max-w-3xl pixel-panel p-4 sm:p-6 my-auto">
        <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b-2 border-[#e6ccb2]">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2d1818]">
            {t.chooseCat}
          </h2>
          <button onClick={onBack} className="pixel-btn pixel-btn-cream touch-target px-3 py-1.5 text-lg">
            {t.back}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {BREED_ORDER.map((breed) => {
            const selected = cat.breed === breed;
            return (
              <button
                key={breed}
                type="button"
                onClick={() =>
                  onChange({
                    breed,
                    name: cat.name.trim() ? cat.name : t.defaultCatNames[breed]
                  })
                }
                className={`p-3 border-3 text-center cursor-pointer transition-transform ${
                  selected
                    ? 'bg-[#ffd6e2] border-[#e86b92] -translate-y-1 shadow-[0_5px_0_0_#2d1818]'
                    : 'bg-[#fff6eb] border-[#2d1818] shadow-[0_4px_0_0_#2d1818]'
                }`}
              >
                <CatPreviewCanvas
                  breed={breed}
                  action={selected ? 'happy' : 'idle'}
                  size={84}
                />
                <div className="text-xl font-extrabold text-[#2d1818] mt-2 leading-tight">
                  {breedMeta[breed].label}
                </div>
                <div className="text-base font-semibold text-[#6b4039] mt-1 leading-tight">
                  {breedMeta[breed].perk}
                </div>
              </button>
            );
          })}
        </div>

        <div className="pixel-panel-rose p-4 flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
          <div className="flex-1">
            <label className="block text-lg font-bold text-[#4a2c2a] mb-1">
              {t.catNameLabel}
            </label>
            <input
              type="text"
              maxLength={14}
              value={cat.name}
              onChange={(e) => onChange({ ...cat, name: e.target.value })}
              placeholder={t.catNamePlaceholder}
              className="pixel-input text-xl"
            />
          </div>
          <button
            onClick={onOpenCafe}
            className="pixel-btn pixel-btn-berry px-6 py-2.5 text-2xl sm:w-auto"
          >
            {t.openCafe}
          </button>
        </div>
      </div>
    </div>
  );
}
