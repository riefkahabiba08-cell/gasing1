import { ArrowRight, Award, Map, Trophy } from 'lucide-react';
import { LevelMeta } from '../types/gasing';

interface LevelUpModalProps {
  levelMeta: LevelMeta | null;
  hasNextLevel: boolean;
  onNextLevel: () => void;
  onBackToMap: () => void;
}

export function LevelUpModal({
  levelMeta,
  hasNextLevel,
  onNextLevel,
  onBackToMap,
}: LevelUpModalProps) {
  if (!levelMeta) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-stone-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="levelup-title"
    >
      <div className="w-full max-w-md rounded-3xl border-2 border-amber-300 bg-white p-6 sm:p-8 text-center shadow-2xl animate-pop-in">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-amber-100 text-amber-500 shadow-xs">
          {levelMeta.id === 3 || levelMeta.id === 8 ? (
            <Trophy className="h-12 w-12" />
          ) : (
            <Award className="h-12 w-12" />
          )}
        </div>

        <p className="mt-4 text-sm font-extrabold text-emerald-700">
          10 Soal Berturut-turut Benar! · Level {levelMeta.id} Tuntas
        </p>

        <h2 id="levelup-title" className="font-display mt-1 text-3xl font-bold text-stone-900">
          Luar Biasa!
        </h2>

        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <p className="text-xs font-bold text-amber-700">Piala Baru Diraih</p>
          <p className="font-display mt-0.5 text-xl font-bold text-stone-900">
            {levelMeta.badgeTitle}
          </p>
          <p className="mt-1 text-sm font-medium text-stone-600">
            {levelMeta.badgeSubtitle}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {hasNextLevel ? (
            <button
              type="button"
              onClick={onNextLevel}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-emerald-600 border-b-4 bg-emerald-500 px-6 py-3.5 text-lg font-extrabold text-white transition-all hover:bg-emerald-600 active:translate-y-0.5 active:border-b-2"
            >
              <span>Lanjut ke Level {levelMeta.id + 1}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : (
            <div className="rounded-2xl bg-emerald-50 p-3 text-sm font-bold text-emerald-800">
              Selamat! Kamu sudah menaklukkan semua 8 Level GASING Kelas 1 SD!
            </div>
          )}

          <button
            type="button"
            onClick={onBackToMap}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-stone-200 border-b-4 bg-white px-6 py-3 text-base font-bold text-stone-700 hover:bg-stone-50 active:translate-y-0.5 active:border-b-2"
          >
            <Map className="h-4 w-4" />
            <span>Kembali ke Peta Level</span>
          </button>
        </div>
      </div>
    </div>
  );
}
