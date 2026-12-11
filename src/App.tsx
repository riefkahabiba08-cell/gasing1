import { useCallback, useEffect, useState } from 'react';
import { ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { LevelMap } from './components/LevelMap';
import { LevelUpModal } from './components/LevelUpModal';
import { ParentDashboardModal } from './components/ParentDashboardModal';
import { PlayWorkspace } from './components/PlayWorkspace';
import { TrophyGallery } from './components/TrophyGallery';
import { LEVELS, createInitialProgress } from './data/curriculum';
import { LevelId, StudentProgress } from './types/gasing';
import { playLevelUpSound } from './utils/sound';

const STORAGE_KEY = 'gasing_ceria_progress_v1';

type ActiveView = 'map' | 'play' | 'trophies';

function loadProgress(): StudentProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const initial = createInitialProgress();
    return {
      ...initial,
      ...parsed,
      levelStats: {
        ...initial.levelStats,
        ...(parsed.levelStats ?? {}),
      },
      earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : [],
    };
  } catch {
    return createInitialProgress();
  }
}

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(loadProgress);
  const [view, setView] = useState<ActiveView>('map');
  const [activeLevel, setActiveLevel] = useState<LevelId>(1);
  const [parentModalOpen, setParentModalOpen] = useState(false);
  const [celebratingLevel, setCelebratingLevel] = useState<LevelId | null>(null);
  const [confettiActive, setConfettiActive] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleSelectLevel = useCallback((level: LevelId) => {
    setActiveLevel(level);
    setView('play');
  }, []);

  const handleRecordAnswer = useCallback(
    (levelId: LevelId, isCorrect: boolean, newStreak: number) => {
      setProgress((prev) => {
        const currentStat = prev.levelStats[levelId];
        return {
          ...prev,
          totalAnswered: prev.totalAnswered + 1,
          totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
          levelStats: {
            ...prev.levelStats,
            [levelId]: {
              ...currentStat,
              attempts: currentStat.attempts + 1,
              correctTotal: currentStat.correctTotal + (isCorrect ? 1 : 0),
              bestStreak: Math.max(currentStat.bestStreak, newStreak),
            },
          },
        };
      });
    },
    []
  );

  const handleLevelComplete = useCallback(
    (levelId: LevelId) => {
      playLevelUpSound(progress.soundEnabled);
      setConfettiActive(true);
      setCelebratingLevel(levelId);

      window.setTimeout(() => {
        setConfettiActive(false);
      }, 3900);

      setProgress((prev) => {
        const nextLevel = Math.min(8, levelId + 1) as LevelId;
        const highestUnlockedLevel = Math.max(
          prev.highestUnlockedLevel,
          nextLevel
        ) as LevelId;
        const earnedBadges = prev.earnedBadges.includes(levelId)
          ? prev.earnedBadges
          : [...prev.earnedBadges, levelId];

        return {
          ...prev,
          highestUnlockedLevel,
          earnedBadges,
          levelStats: {
            ...prev.levelStats,
            [levelId]: {
              ...prev.levelStats[levelId],
              completed: true,
              bestStreak: 10,
            },
          },
        };
      });
    },
    [progress.soundEnabled]
  );

  const handleToggleSound = () => {
    setProgress((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const handleToggleDemoMode = () => {
    setProgress((prev) => ({
      ...prev,
      demoMode: !prev.demoMode,
    }));
  };

  const handleResetProgress = () => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    setActiveLevel(1);
    setView('map');
    setCelebratingLevel(null);
  };

  const celebratingMeta =
    celebratingLevel !== null
      ? LEVELS.find((l) => l.id === celebratingLevel) ?? null
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF2] text-stone-800">
      <ConfettiCanvas active={confettiActive} />

      {/* Top Navigation Bar (Clean 3-Zone Contract) */}
      <header className="sticky top-0 z-30 border-b border-amber-200/70 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3.5">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setView('map')}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-orange-600 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            GASING Ceria
          </button>

          {/* Zone 2: Clean Nav Links */}
          <nav className="flex items-center gap-4 sm:gap-6 text-sm font-bold text-stone-600">
            <button
              type="button"
              onClick={() => setView('map')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 ${
                view === 'map' ? 'text-orange-600 underline decoration-2 underline-offset-4' : ''
              }`}
            >
              Peta Level
            </button>
            <button
              type="button"
              onClick={() => setView('trophies')}
              className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-900 ${
                view === 'trophies'
                  ? 'text-orange-600 underline decoration-2 underline-offset-4'
                  : ''
              }`}
            >
              Koleksi Piala ({progress.earnedBadges.length})
            </button>
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={progress.soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
              className="hidden sm:inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-stone-900"
            >
              {progress.soundEnabled ? (
                <Volume2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <VolumeX className="h-4 w-4 text-stone-400" />
              )}
              <span>{progress.soundEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
            </button>
          </nav>

          {/* Zone 3: Parent/Teacher Corner Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={progress.soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
              className="sm:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-700"
            >
              {progress.soundEnabled ? (
                <Volume2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <VolumeX className="h-4 w-4 text-stone-400" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setParentModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-stone-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800 whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="h-4 w-4 text-sky-600" />
              <span>Orang Tua / Guru</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'map' && (
          <LevelMap progress={progress} onSelectLevel={handleSelectLevel} />
        )}
        {view === 'play' && (
          <PlayWorkspace
            levelId={activeLevel}
            demoMode={progress.demoMode}
            soundEnabled={progress.soundEnabled}
            onRecordAnswer={handleRecordAnswer}
            onLevelComplete={handleLevelComplete}
            onBackToMap={() => setView('map')}
          />
        )}
        {view === 'trophies' && (
          <TrophyGallery
            progress={progress}
            onBackToMap={() => setView('map')}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-amber-200/60 bg-white/60 py-4 px-4 text-center text-xs font-semibold text-stone-500">
        GASING Ceria · Belajar Matematika Kelas 1 SD Metode GASING (Gampang, Asyik, Menyenangkan)
      </footer>

      {/* Level Up Celebration Modal */}
      <LevelUpModal
        levelMeta={celebratingMeta}
        hasNextLevel={celebratingLevel !== null && celebratingLevel < 8}
        onNextLevel={() => {
          if (celebratingLevel !== null && celebratingLevel < 8) {
            const next = (celebratingLevel + 1) as LevelId;
            setCelebratingLevel(null);
            setActiveLevel(next);
            setView('play');
          }
        }}
        onBackToMap={() => {
          setCelebratingLevel(null);
          setView('map');
        }}
      />

      {/* Parent / Teacher Dashboard Modal */}
      <ParentDashboardModal
        isOpen={parentModalOpen}
        progress={progress}
        onClose={() => setParentModalOpen(false)}
        onToggleDemoMode={handleToggleDemoMode}
        onResetProgress={handleResetProgress}
        onJumpToLevel={handleSelectLevel}
      />
    </div>
  );
}
