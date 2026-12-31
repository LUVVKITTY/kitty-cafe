import { useEffect, useState } from 'react';
import { Dictionary } from '../game/i18n';
import { DaySummary } from '../game/types';

interface Props {
  t: Dictionary;
  summary: DaySummary;
  onNextDay: () => void;
  onMainMenu: () => void;
}

export function DayLedgerModal({ t, summary, onNextDay, onMainMenu }: Props) {
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    const timers: number[] = [];
    for (let i = 1; i <= 7; i++) {
      timers.push(window.setTimeout(() => setRevealed(i), i * 240));
    }
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [summary.day]);

  const rows = [
    { label: t.ledgerSales, value: `+${summary.sales}`, color: 'text-[#4a6b48]' },
    { label: t.ledgerTips, value: `+${summary.tips}`, color: 'text-[#4a6b48]' },
    { label: t.ledgerCatBonus, value: `+${summary.catMoodBonus}`, color: 'text-[#b86d28]' },
    { label: t.ledgerCosts, value: `-${summary.ingredientCosts}`, color: 'text-[#a64253]' },
    { label: t.ledgerWaste, value: `-${summary.wasteCost}`, color: 'text-[#a64253]' }
  ];

  const isProfit = summary.netProfit >= 0;

  return (
    <div className="fixed inset-0 z-50 bg-[#2d1818]/75 flex items-center justify-center p-2 sm:p-6 safe-area-pad overflow-y-auto">
      {/* Cocoa leather ledger book cover framing ruled cream pages */}
      <div className="w-full max-w-lg max-h-[94dvh] overflow-y-auto bg-[#5e342f] border-4 border-[#2d1818] p-2 sm:p-3 shadow-[0_8px_0_0_rgba(20,10,10,0.6)] animate-ledger-open my-auto">
        <div className="ledger-paper border-3 border-[#2d1818] p-3.5 sm:p-6">
          <div className="text-center border-b-2 border-[#b87e6c] pb-2 mb-3">
            <div className="text-lg font-bold text-[#8c584c]">
              {t.ledgerDay} {summary.day}
            </div>
            <h2 className="text-4xl font-extrabold text-[#2d1818] leading-tight">
              {t.ledgerTitle}
            </h2>
          </div>

          <div className="space-y-1.5 text-2xl font-bold tabular-nums">
            {rows.map((row, idx) => (
              <div
                key={row.label}
                className={`flex items-center justify-between px-1 transition-all duration-200 ${
                  revealed > idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
              >
                <span className="text-[#4a2c2a]">{row.label}</span>
                <span dir="ltr" className={`inline-block tabular-nums ${row.color}`}>
                  {row.value}
                </span>
              </div>
            ))}

            <div
              className={`pt-2 mt-2 border-t-3 border-double border-[#4a2c2a] flex items-center justify-between text-3xl transition-all duration-200 ${
                revealed >= 6 ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="text-[#2d1818]">
                {t.ledgerNet} ({isProfit ? t.ledgerProfit : t.ledgerLoss})
              </span>
              <span dir="ltr" className={`inline-block tabular-nums ${isProfit ? 'text-[#3d6b3b]' : 'text-[#b5374a]'}`}>
                {isProfit ? `+${summary.netProfit}` : summary.netProfit}
              </span>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t-2 border-[#e6ccb2] flex items-center justify-center gap-6 text-lg font-bold text-[#6b4039] tabular-nums">
            <span>{t.ledgerServed}: {summary.customersServed}</span>
            <span aria-hidden="true">·</span>
            <span>{t.ledgerMissed}: {summary.customersMissed}</span>
          </div>

          {/* Animated 1-3 Star Rating */}
          <div className="mt-4 text-center">
            <div className="text-lg font-bold text-[#6b4039] mb-1">{t.ledgerRating}</div>
            <div className="flex items-center justify-center gap-3 h-12">
              {[1, 2, 3].map((starNum) => {
                const earned = starNum <= summary.stars;
                return (
                  <span
                    key={starNum}
                    className={`text-5xl leading-none ${
                      revealed >= 7
                        ? earned
                          ? 'text-[#f2be5c] drop-shadow-[0_3px_0_#2d1818] animate-star-pop'
                          : 'text-[#d9c4b0]'
                        : 'opacity-0'
                    }`}
                  >
                    ★
                  </span>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
            <button
              onClick={onMainMenu}
              className="pixel-btn pixel-btn-cream py-2.5 px-4 text-xl sm:flex-1"
            >
              {t.mainMenu}
            </button>
            <button
              onClick={onNextDay}
              className="pixel-btn pixel-btn-berry py-2.5 px-4 text-2xl sm:flex-[1.5]"
            >
              {t.nextDay}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
