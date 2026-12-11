import { Award, CheckCircle2, Lock, Play } from 'lucide-react';
import { LEVELS, STREAK_TARGET } from '../data/curriculum';
import { LevelId, StudentProgress } from '../types/gasing';

interface LevelMapProps {
  progress: StudentProgress;
  onSelectLevel: (level: LevelId) => void;
}

export function LevelMap({ progress, onSelectLevel }: LevelMapProps) {
  const completedCount = LEVELS.filter((lvl) => progress.levelStats[lvl.id].completed).length;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 sm:py-8">
      {/* Hero Banner */}
      <section className="mb-8 rounded-3xl border-2 border-amber-200/80 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold text-orange-600">
              Matematika Kelas 1 SD · Metode GASING
            </p>
            <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-bold text-stone-900 leading-tight [text-wrap:balance]">
              Gampang, Asyik, dan Menyenangkan!
            </h1>
            <p className="mt-2.5 text-base font-medium text-stone-600 leading-relaxed">
              Pilih level yang terbuka di bawah ini. Jawab benar <strong>10 soal berturut-turut</strong>{' '}
              (5 soal dengan gambar benda konkret, lalu 5 soal mencongak cepat 7 detik) untuk membuka level berikutnya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="rounded-2xl border border-stone-200 bg-amber-50/60 px-5 py-3.5 text-center">
              <p className="text-xs font-bold text-stone-500">Level Selesai</p>
              <p className="font-display tabular-nums mt-0.5 text-2xl font-bold text-stone-900">
                {completedCount} / {LEVELS.length}
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-emerald-50/60 px-5 py-3.5 text-center">
              <p className="text-xs font-bold text-stone-500">Piala Terkumpul</p>
              <p className="font-display tabular-nums mt-0.5 text-2xl font-bold text-emerald-700">
                {progress.earnedBadges.length} / {LEVELS.length}
              </p>
            </div>
          </div>
        </div>

        {progress.demoMode && (
          <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-bold text-sky-900">
            <span>Mode Demo Guru/Orang Tua aktif — Semua 8 level terbuka untuk ditinjau.</span>
          </div>
        )}
      </section>

      {/* 8-Level Grid */}
      <section aria-label="Daftar 8 Level GASING">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((lvl) => {
            const stats = progress.levelStats[lvl.id];
            const isUnlocked = progress.demoMode || lvl.id <= progress.highestUnlockedLevel;
            const isCompleted = stats.completed;
            const isNextUp = isUnlocked && !isCompleted && lvl.id === progress.highestUnlockedLevel;

            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => onSelectLevel(lvl.id)}
                className={`group relative flex flex-col justify-between rounded-3xl border-2 p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                  !isUnlocked
                    ? 'cursor-not-allowed border-stone-200 bg-stone-100/80 opacity-75'
                    : isNextUp
                    ? 'border-orange-400 bg-white shadow-sm hover:-translate-y-0.5 hover:shadow-md'
                    : isCompleted
                    ? 'border-emerald-300 bg-white hover:-translate-y-0.5 hover:shadow-sm'
                    : 'border-stone-200 bg-white hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-sm'
                }`}
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display tabular-nums flex h-11 w-11 items-center justify-center rounded-2xl text-xl font-bold ${
                        !isUnlocked
                          ? 'bg-stone-200 text-stone-500'
                          : isCompleted
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {lvl.id}
                    </span>

                    {!isUnlocked ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-stone-500">
                        <Lock className="h-4 w-4" />
                        <span>Terkunci</span>
                      </span>
                    ) : isCompleted ? (
                      <span className="flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Lulus</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-extrabold text-orange-600">
                        <Play className="h-4 w-4 fill-current" />
                        <span>Siap Main</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h2 className="font-display mt-4 text-lg font-bold text-stone-900 leading-snug">
                    {lvl.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-stone-600 line-clamp-2">
                    {isUnlocked
                      ? lvl.concept
                      : `Selesaikan Level ${lvl.id - 1} (${STREAK_TARGET} benar berturut-turut) untuk membuka.`}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold">
                  {isCompleted ? (
                    <span className="flex items-center gap-1.5 text-amber-700">
                      <Award className="h-4 w-4" />
                      <span className="truncate">{lvl.badgeTitle}</span>
                    </span>
                  ) : isUnlocked ? (
                    <span className="tabular-nums text-stone-500">
                      Rekor streak: {stats.bestStreak}/{STREAK_TARGET}
                    </span>
                  ) : (
                    <span className="text-stone-400">Level {lvl.id} · Terkunci</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
