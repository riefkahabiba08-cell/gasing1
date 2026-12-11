import { useState } from 'react';
import { RotateCcw, ShieldCheck, Unlock, X } from 'lucide-react';
import { LEVELS, STREAK_TARGET } from '../data/curriculum';
import { LevelId, StudentProgress } from '../types/gasing';

interface ParentDashboardModalProps {
  isOpen: boolean;
  progress: StudentProgress;
  onClose: () => void;
  onToggleDemoMode: () => void;
  onResetProgress: () => void;
  onJumpToLevel: (level: LevelId) => void;
}

export function ParentDashboardModal({
  isOpen,
  progress,
  onClose,
  onToggleDemoMode,
  onResetProgress,
  onJumpToLevel,
}: ParentDashboardModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;
  const completedLevels = LEVELS.filter((l) => progress.levelStats[l.id].completed).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-dashboard-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-2 border-stone-200 bg-white p-6 sm:p-8 shadow-xl animate-pop-in">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 id="parent-dashboard-title" className="font-display text-2xl font-bold text-stone-900">
                Dasbor Orang Tua & Guru
              </h2>
              <p className="text-sm font-medium text-stone-600">
                Pantau perkembangan anak dan tinjau seluruh materi Metode GASING.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dasbor"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Summary Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
            <p className="text-xs font-bold text-stone-500">Level Tertinggi</p>
            <p className="font-display tabular-nums mt-1 text-2xl font-bold text-stone-900">
              Level {progress.highestUnlockedLevel}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
            <p className="text-xs font-bold text-stone-500">Level Tuntas</p>
            <p className="font-display tabular-nums mt-1 text-2xl font-bold text-emerald-700">
              {completedLevels} / 8
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
            <p className="text-xs font-bold text-stone-500">Total Soal Dijawab</p>
            <p className="font-display tabular-nums mt-1 text-2xl font-bold text-stone-900">
              {progress.totalAnswered}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
            <p className="text-xs font-bold text-stone-500">Akurasi Jawaban</p>
            <p className="font-display tabular-nums mt-1 text-2xl font-bold text-sky-700">
              {accuracy}%
            </p>
          </div>
        </div>

        {/* Demo Mode Toggle */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4">
          <div className="flex items-start gap-3">
            <Unlock className="mt-0.5 h-5 w-5 text-sky-700 shrink-0" />
            <div>
              <p className="font-bold text-stone-900">Buka Semua Level (Mode Demo)</p>
              <p className="text-sm font-medium text-stone-600">
                Aktifkan untuk meninjau materi Level 1–8 kapan saja tanpa menunggu anak membuka gembok.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={progress.demoMode}
            onClick={onToggleDemoMode}
            className={`relative inline-flex h-9 w-16 shrink-0 cursor-pointer items-center rounded-full border-2 transition-colors ${
              progress.demoMode
                ? 'border-sky-600 bg-sky-600'
                : 'border-stone-300 bg-stone-200'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                progress.demoMode ? 'translate-x-8' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Per-Level Breakdown */}
        <div className="mt-6">
          <h3 className="font-display text-lg font-bold text-stone-900 mb-3">
            Ringkasan Progres Tiap Level
          </h3>
          <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200 overflow-hidden">
            {LEVELS.map((lvl) => {
              const stat = progress.levelStats[lvl.id];
              const unlocked = progress.demoMode || lvl.id <= progress.highestUnlockedLevel;
              return (
                <div
                  key={lvl.id}
                  className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3 text-sm"
                >
                  <div className="min-w-[200px] flex-1">
                    <p className="font-bold text-stone-900">
                      Level {lvl.id}: {lvl.title}
                    </p>
                    <p className="text-xs font-medium text-stone-500">
                      {stat.completed
                        ? `Selesai · Piala "${lvl.badgeTitle}"`
                        : unlocked
                        ? `Terbuka · Rekor streak ${stat.bestStreak}/${STREAK_TARGET}`
                        : 'Terkunci'}
                      {stat.attempts > 0 ? ` · ${stat.correctTotal}/${stat.attempts} benar` : ''}
                    </p>
                  </div>

                  {unlocked && (
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToLevel(lvl.id);
                        onClose();
                      }}
                      className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-700 whitespace-nowrap shrink-0"
                    >
                      Buka Level {lvl.id}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Reset Progress */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-200">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-bold text-rose-700 hover:bg-rose-100"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Atur Ulang Progres Siswa</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-rose-700">
                Yakin hapus semua progres & piala?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-xl bg-rose-600 px-3.5 py-1.5 text-sm font-bold text-white hover:bg-rose-700"
              >
                Ya, Reset Semua
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-stone-200 bg-white px-3.5 py-1.5 text-sm font-bold text-stone-700 hover:bg-stone-50"
              >
                Batal
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-stone-800 whitespace-nowrap shrink-0"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
