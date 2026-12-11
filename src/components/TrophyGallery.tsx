import { Award, Lock, Trophy } from 'lucide-react';
import { LEVELS } from '../data/curriculum';
import { StudentProgress } from '../types/gasing';

interface TrophyGalleryProps {
  progress: StudentProgress;
  onBackToMap: () => void;
}

export function TrophyGallery({ progress, onBackToMap }: TrophyGalleryProps) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 py-6 sm:py-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold text-amber-600">
            Penghargaan Belajar · {progress.earnedBadges.length} dari {LEVELS.length} Piala
          </p>
          <h1 className="font-display mt-1 text-3xl sm:text-4xl font-bold text-stone-900">
            Koleksi Piala & Lencana
          </h1>
          <p className="mt-1.5 text-base font-medium text-stone-600">
            Kumpulkan semua piala dengan menyelesaikan 10 soal berturut-turut di setiap level!
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToMap}
          className="self-start rounded-2xl border-2 border-stone-200 border-b-4 bg-white px-5 py-2.5 text-sm font-bold text-stone-800 hover:bg-stone-50 active:translate-y-0.5 active:border-b-2 whitespace-nowrap shrink-0"
        >
          Kembali ke Peta Level
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LEVELS.map((lvl) => {
          const earned = progress.earnedBadges.includes(lvl.id);
          return (
            <div
              key={lvl.id}
              className={`flex flex-col items-center rounded-3xl border-2 p-6 text-center transition-all ${
                earned
                  ? 'border-amber-300 bg-white shadow-xs'
                  : 'border-stone-200 bg-stone-100/70 opacity-70'
              }`}
            >
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-3xl ${
                  earned
                    ? 'bg-amber-100 text-amber-600'
                    : 'bg-stone-200 text-stone-400'
                }`}
              >
                {earned ? (
                  lvl.id === 3 || lvl.id === 8 ? (
                    <Trophy className="h-10 w-10" />
                  ) : (
                    <Award className="h-10 w-10" />
                  )
                ) : (
                  <Lock className="h-8 w-8" />
                )}
              </div>

              <p className="mt-4 text-xs font-extrabold text-stone-500">
                Level {lvl.id} · {earned ? 'Diraih' : 'Belum Diraih'}
              </p>
              <h2 className="font-display mt-1 text-lg font-bold text-stone-900">
                {lvl.badgeTitle}
              </h2>
              <p className="mt-1 text-sm font-medium text-stone-600">
                {lvl.badgeSubtitle}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
