import { RECIPES } from '../game/data';
import { Dictionary } from '../game/i18n';
import { RecipeId } from '../game/types';
import { RecipeIconCanvas } from './PixelPreview';

interface Props {
  t: Dictionary;
  onClose: () => void;
}

export function RecipeBookModal({ t, onClose }: Props) {
  const entries: { id: RecipeId; name: string; steps: string[] }[] = [
    { id: 'coffee', name: t.recipeCoffee, steps: t.stepsCoffee },
    { id: 'tea', name: t.recipeTea, steps: t.stepsTea },
    { id: 'cupcake', name: t.recipeCupcake, steps: t.stepsCupcake }
  ];

  return (
    <div className="fixed inset-0 z-40 bg-[#2d1818]/60 flex items-center justify-center p-2 sm:p-6 safe-area-pad overflow-y-auto">
      <div className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto pixel-panel p-3.5 sm:p-6 ledger-paper animate-ledger-open my-auto">
        <div className="flex items-center justify-between border-b-2 border-[#c98a94] pb-3 mb-4">
          <h2 className="text-3xl font-extrabold text-[#2d1818]">
            {t.recipeBookTitle}
          </h2>
          <button onClick={onClose} className="pixel-btn pixel-btn-berry touch-target px-4 py-1.5 text-lg">
            {t.close}
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {entries.map((entry) => {
            const def = RECIPES[entry.id];
            const totalTime = (def.prepSec + def.bakeSec).toFixed(0);
            return (
              <div
                key={entry.id}
                className="bg-[#fffaf2] border-3 border-[#4a2c2a] p-3 flex flex-col sm:flex-row gap-3 items-start"
              >
                <div className="bg-[#ffe4ec] border-2 border-[#2d1818] p-2 shrink-0 mx-auto sm:mx-0">
                  <RecipeIconCanvas recipe={entry.id} size={52} />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="text-2xl font-extrabold text-[#2d1818]">{entry.name}</h3>
                    <div className="text-base font-bold text-[#6b4039] tabular-nums flex items-center gap-2">
                      <span>{t.recipeCost}: {def.cost}</span>
                      <span>·</span>
                      <span>{t.recipePrice}: {def.price}</span>
                      <span>·</span>
                      <span>{t.recipeTime}: {totalTime}{t.secondsShort}</span>
                    </div>
                  </div>
                  <ol className="list-decimal list-inside text-lg text-[#4a2c2a] space-y-0.5 leading-snug">
                    {entry.steps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
