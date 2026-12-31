import { useEffect, useState } from 'react';
import { AudioControlsModal } from './components/AudioControlsModal';
import { ChooseCat } from './components/ChooseCat';
import { CustomizeGirl } from './components/CustomizeGirl';
import { DayLedgerModal } from './components/DayLedgerModal';
import { GameView } from './components/GameView';
import { RecipeBookModal } from './components/RecipeBookModal';
import { TitleScreen } from './components/TitleScreen';
import { cafeAudio } from './game/audio';
import { TEXT } from './game/i18n';
import { createDefaultSave, loadSave, persistSave } from './game/storage';
import { AudioSettings, CatMeters, DaySummary, SaveData, ScreenMode } from './game/types';

export default function App() {
  const [hasExistingSave, setHasExistingSave] = useState<boolean>(() => loadSave() !== null);
  const [save, setSave] = useState<SaveData>(() => loadSave() ?? createDefaultSave());
  const [screen, setScreen] = useState<ScreenMode>('TITLE');
  const [dayRunKey, setDayRunKey] = useState(0);
  const [showRecipes, setShowRecipes] = useState(false);
  const [showAudio, setShowAudio] = useState(false);
  const [pendingSummary, setPendingSummary] = useState<DaySummary | null>(null);

  const t = TEXT[save.language];

  // Keep <html lang/dir> and <body> synced with active language
  useEffect(() => {
    const dir = save.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = save.language;
    document.documentElement.dir = dir;
    document.body.dir = dir;
    document.body.lang = save.language;
  }, [save.language]);

  // Keep audio engine synced
  useEffect(() => {
    cafeAudio.setSettings(save.audio);
  }, [save.audio]);

  const updateSave = (updater: (prev: SaveData) => SaveData) => {
    setSave((prev) => {
      const next = updater(prev);
      persistSave(next);
      return next;
    });
  };

  const toggleLanguage = () => {
    cafeAudio.click();
    updateSave((prev) => {
      const nextLang = prev.language === 'ar' ? 'en' : 'ar';
      return {
        ...prev,
        language: nextLang
      };
    });
  };

  const handleAudioChange = (next: AudioSettings) => {
    cafeAudio.init();
    updateSave((prev) => ({ ...prev, audio: next }));
  };

  const handleStartNew = () => {
    cafeAudio.click();
    const fresh = createDefaultSave();
    fresh.language = save.language;
    fresh.audio = save.audio;
    if (save.language === 'en') {
      fresh.girl.name = TEXT.en.defaultGirlName;
      fresh.cat.name = TEXT.en.defaultCatNames[fresh.cat.breed];
    }
    setSave(fresh);
    setScreen('CUSTOMIZE_GIRL');
  };

  const handleContinue = () => {
    cafeAudio.click();
    setDayRunKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const handleOpenCafe = () => {
    cafeAudio.init();
    cafeAudio.meow();
    updateSave((prev) => ({
      ...prev,
      girl: {
        ...prev.girl,
        name: prev.girl.name.trim() || t.defaultGirlName
      },
      cat: {
        ...prev.cat,
        name: prev.cat.name.trim() || t.defaultCatNames[prev.cat.breed]
      }
    }));
    setHasExistingSave(true);
    setDayRunKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const handleDayEnd = (summary: DaySummary, finalMeters: CatMeters, endCoins: number) => {
    setPendingSummary(summary);
    updateSave((prev) => ({
      ...prev,
      coins: endCoins,
      catMeters: finalMeters,
      totalStars: prev.totalStars + summary.stars,
      tutorialCompleted: true,
      history: [...prev.history, summary].slice(-30)
    }));
    setHasExistingSave(true);
    setScreen('LEDGER');
  };

  const handleNextDay = () => {
    cafeAudio.click();
    updateSave((prev) => ({
      ...prev,
      day: prev.day + 1,
      catMeters: {
        hunger: Math.min(100, prev.catMeters.hunger + 15),
        happiness: Math.min(100, prev.catMeters.happiness + 15),
        cleanliness: Math.min(100, prev.catMeters.cleanliness + 10),
        energy: 95
      }
    }));
    setPendingSummary(null);
    setDayRunKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const handleRestartDay = () => {
    cafeAudio.click();
    setDayRunKey((k) => k + 1);
    setScreen('PLAYING');
  };

  return (
    <div
      dir={save.language === 'ar' ? 'rtl' : 'ltr'}
      lang={save.language}
      className="w-full h-full font-pixel relative overflow-hidden"
    >
      {screen === 'TITLE' && (
        <TitleScreen
          t={t}
          save={save}
          hasExistingSave={hasExistingSave}
          onStartNew={handleStartNew}
          onContinue={handleContinue}
          onToggleLanguage={toggleLanguage}
          onOpenAudio={() => {
            cafeAudio.click();
            setShowAudio(true);
          }}
        />
      )}

      {screen === 'CUSTOMIZE_GIRL' && (
        <CustomizeGirl
          t={t}
          girl={save.girl}
          onChange={(girl) => setSave((prev) => ({ ...prev, girl }))}
          onBack={() => {
            cafeAudio.click();
            setScreen('TITLE');
          }}
          onNext={() => {
            cafeAudio.click();
            setScreen('CHOOSE_CAT');
          }}
        />
      )}

      {screen === 'CHOOSE_CAT' && (
        <ChooseCat
          t={t}
          cat={save.cat}
          onChange={(cat) => setSave((prev) => ({ ...prev, cat }))}
          onBack={() => {
            cafeAudio.click();
            setScreen('CUSTOMIZE_GIRL');
          }}
          onOpenCafe={handleOpenCafe}
        />
      )}

      {screen === 'PLAYING' && (
        <GameView
          key={dayRunKey}
          t={t}
          girl={save.girl}
          cat={save.cat}
          initialMeters={save.catMeters}
          day={save.day}
          coins={save.coins}
          tutorialActive={!save.tutorialCompleted && save.day === 1}
          audioSettings={save.audio}
          pausedExternal={showRecipes || showAudio}
          onDayEnd={handleDayEnd}
          onOpenRecipes={() => {
            cafeAudio.click();
            setShowRecipes(true);
          }}
          onOpenAudio={() => {
            cafeAudio.click();
            setShowAudio(true);
          }}
          onToggleLanguage={toggleLanguage}
          onRestartDay={handleRestartDay}
          onMainMenu={() => {
            cafeAudio.click();
            setScreen('TITLE');
          }}
        />
      )}

      {screen === 'LEDGER' && pendingSummary && (
        <DayLedgerModal
          t={t}
          summary={pendingSummary}
          onNextDay={handleNextDay}
          onMainMenu={() => {
            cafeAudio.click();
            setPendingSummary(null);
            setScreen('TITLE');
          }}
        />
      )}

      {showRecipes && (
        <RecipeBookModal
          t={t}
          onClose={() => {
            cafeAudio.click();
            setShowRecipes(false);
          }}
        />
      )}

      {showAudio && (
        <AudioControlsModal
          t={t}
          settings={save.audio}
          onChange={handleAudioChange}
          onClose={() => {
            cafeAudio.click();
            setShowAudio(false);
          }}
        />
      )}
    </div>
  );
}
