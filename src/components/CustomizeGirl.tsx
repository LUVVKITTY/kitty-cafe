import { useState } from 'react';
import {
  ACCESSORIES,
  EYE_COLORS,
  HAIR_COLORS,
  HAIR_STYLES,
  OUTFITS,
  SKIN_TONES
} from '../game/data';
import { Dictionary } from '../game/i18n';
import { GirlCustomization, HairStyleId, OutfitId, AccessoryId } from '../game/types';
import { GirlPreviewCanvas } from './PixelPreview';

interface Props {
  t: Dictionary;
  girl: GirlCustomization;
  onChange: (next: GirlCustomization) => void;
  onBack: () => void;
  onNext: () => void;
}

type TabId = 'skin' | 'hair' | 'eyes' | 'outfit' | 'accessory';

export function CustomizeGirl({ t, girl, onChange, onBack, onNext }: Props) {
  const [tab, setTab] = useState<TabId>('hair');

  const hairLabels: Record<HairStyleId, string> = {
    bob: t.hairBob,
    long: t.hairLong,
    buns: t.hairBuns,
    ponytail: t.hairPonytail,
    hijab: t.hairHijab
  };

  const outfitLabels: Record<OutfitId, string> = {
    apron_pink: t.outfitApronPink,
    cardigan_rose: t.outfitCardiganRose,
    vest_cocoa: t.outfitVestCocoa,
    sailor_cream: t.outfitSailorCream,
    tunic_modest: t.outfitTunicModest
  };

  const accLabels: Record<AccessoryId, string> = {
    none: t.accNone,
    cat_ears: t.accCatEars,
    bow: t.accBow,
    flower: t.accFlower,
    beret: t.accBeret,
    glasses: t.accGlasses
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: 'skin', label: t.tabSkin },
    { id: 'hair', label: t.tabHair },
    { id: 'eyes', label: t.tabEyes },
    { id: 'outfit', label: t.tabOutfit },
    { id: 'accessory', label: t.tabAccessory }
  ];

  return (
    <div className="w-full h-full flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto safe-area-pad">
      <div className="w-full max-w-2xl pixel-panel p-4 sm:p-6 my-auto">
        <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b-2 border-[#e6ccb2]">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2d1818]">
            {t.customizeGirl}
          </h2>
          <button onClick={onBack} className="pixel-btn pixel-btn-cream touch-target px-3 py-1.5 text-lg">
            {t.back}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
          {/* Live Preview Panel */}
          <div className="sm:col-span-5 flex flex-col items-center justify-between gap-3 pixel-panel-rose p-4">
            <GirlPreviewCanvas girl={girl} width={156} height={174} />
            <div className="w-full">
              <label className="block text-base font-bold text-[#4a2c2a] mb-1">
                {t.girlNameLabel}
              </label>
              <input
                type="text"
                maxLength={14}
                value={girl.name}
                onChange={(e) => onChange({ ...girl, name: e.target.value })}
                placeholder={t.girlNamePlaceholder}
                className="pixel-input text-xl text-center"
              />
            </div>
          </div>

          {/* Options Selector */}
          <div className="sm:col-span-7 flex flex-col gap-3">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {tabs.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`pixel-btn px-2.5 py-1.5 text-base ${
                    tab === item.id ? 'pixel-btn-berry' : 'pixel-btn-cream'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pixel-inset p-3 min-h-[170px] flex flex-col gap-3 justify-center">
              {tab === 'skin' && (
                <div className="flex flex-wrap gap-2.5 justify-center">
                  {SKIN_TONES.map((tone) => (
                    <button
                      key={tone}
                      onClick={() => onChange({ ...girl, skinTone: tone })}
                      className={`w-12 h-12 border-3 cursor-pointer ${
                        girl.skinTone === tone ? 'border-[#e86b92] scale-105' : 'border-[#2d1818]'
                      }`}
                      style={{ backgroundColor: tone }}
                      aria-label={tone}
                    />
                  ))}
                </div>
              )}

              {tab === 'hair' && (
                <>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {HAIR_STYLES.map((style) => (
                      <button
                        key={style}
                        onClick={() => onChange({ ...girl, hairStyle: style })}
                        className={`pixel-btn px-3 py-1.5 text-base ${
                          girl.hairStyle === style ? 'pixel-btn-pink' : 'pixel-btn-cream'
                        }`}
                      >
                        {hairLabels[style]}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center pt-1">
                    {HAIR_COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => onChange({ ...girl, hairColor: color })}
                        className={`w-10 h-10 border-3 cursor-pointer ${
                          girl.hairColor === color ? 'border-[#e86b92] scale-105' : 'border-[#2d1818]'
                        }`}
                        style={{ backgroundColor: color }}
                        aria-label={color}
                      />
                    ))}
                  </div>
                </>
              )}

              {tab === 'eyes' && (
                <div className="flex flex-wrap gap-2.5 justify-center">
                  {EYE_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => onChange({ ...girl, eyeColor: color })}
                      className={`w-12 h-12 border-3 cursor-pointer ${
                        girl.eyeColor === color ? 'border-[#e86b92] scale-105' : 'border-[#2d1818]'
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={color}
                    />
                  ))}
                </div>
              )}

              {tab === 'outfit' && (
                <div className="flex flex-wrap gap-2 justify-center">
                  {OUTFITS.map((outfit) => (
                    <button
                      key={outfit}
                      onClick={() => onChange({ ...girl, outfit })}
                      className={`pixel-btn px-3 py-2 text-base ${
                        girl.outfit === outfit ? 'pixel-btn-pink' : 'pixel-btn-cream'
                      }`}
                    >
                      {outfitLabels[outfit]}
                    </button>
                  ))}
                </div>
              )}

              {tab === 'accessory' && (
                <div className="flex flex-wrap gap-2 justify-center">
                  {ACCESSORIES.map((acc) => (
                    <button
                      key={acc}
                      onClick={() => onChange({ ...girl, accessory: acc })}
                      className={`pixel-btn px-3 py-2 text-base ${
                        girl.accessory === acc ? 'pixel-btn-pink' : 'pixel-btn-cream'
                      }`}
                    >
                      {accLabels[acc]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={onNext}
              className="pixel-btn pixel-btn-berry w-full py-2.5 text-2xl mt-auto"
            >
              {t.next}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
