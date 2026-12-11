import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Eye, Lightbulb, Zap } from 'lucide-react';
import {
  BELAJAR_COUNT,
  LEVEL1_PEEK_MS,
  LEVELS,
  MENCONGAK_TIMER_SECONDS,
  STREAK_TARGET,
  generateQuestion,
} from '../data/curriculum';
import { GasingQuestion, LevelId, SubMode } from '../types/gasing';
import { playCorrectSound, playGentleWrongSound, playTapSound } from '../utils/sound';
import { ManipulativeStage } from './ManipulativeStage';
import { TactileKeypad } from './TactileKeypad';

interface PlayWorkspaceProps {
  levelId: LevelId;
  demoMode: boolean;
  soundEnabled: boolean;
  onRecordAnswer: (levelId: LevelId, isCorrect: boolean, newStreak: number) => void;
  onLevelComplete: (levelId: LevelId) => void;
  onBackToMap: () => void;
}

type FeedbackState =
  | { status: 'idle' }
  | { status: 'correct' }
  | { status: 'wrong'; given: number }
  | { status: 'timeout' };

export function PlayWorkspace({
  levelId,
  demoMode,
  soundEnabled,
  onRecordAnswer,
  onLevelComplete,
  onBackToMap,
}: PlayWorkspaceProps) {
  const levelMeta = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];

  const [streak, setStreak] = useState(0);
  const [question, setQuestion] = useState<GasingQuestion>(() => generateQuestion(levelId));
  const [inputVal, setInputVal] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>({ status: 'idle' });
  const [mencongakIntroGate, setMencongakIntroGate] = useState(false);

  // Timer & Level 1 2s peek states
  const [timeLeftMs, setTimeLeftMs] = useState(MENCONGAK_TIMER_SECONDS * 1000);
  const [peekVisible, setPeekVisible] = useState(true);

  const nextTimeoutRef = useRef<number | null>(null);

  const subMode: SubMode = streak < BELAJAR_COUNT ? 'belajar' : 'mencongak';
  const isRemediating = feedback.status === 'wrong' || feedback.status === 'timeout';

  // Reset when levelId changes
  useEffect(() => {
    if (nextTimeoutRef.current) {
      window.clearTimeout(nextTimeoutRef.current);
      nextTimeoutRef.current = null;
    }
    setStreak(0);
    setQuestion(generateQuestion(levelId));
    setInputVal('');
    setFeedback({ status: 'idle' });
    setMencongakIntroGate(false);
    setTimeLeftMs(MENCONGAK_TIMER_SECONDS * 1000);
    setPeekVisible(true);
  }, [levelId]);

  // Cleanup pending timeouts on unmount
  useEffect(() => {
    return () => {
      if (nextTimeoutRef.current) {
        window.clearTimeout(nextTimeoutRef.current);
      }
    };
  }, []);

  const handleTimeout = useCallback(() => {
    setFeedback({ status: 'timeout' });
    playGentleWrongSound(soundEnabled);
    setStreak(0);
    onRecordAnswer(levelId, false, 0);
  }, [levelId, onRecordAnswer, soundEnabled]);

  // Mencongak 7s timer & Level 1 2-second peek
  useEffect(() => {
    if (subMode !== 'mencongak' || mencongakIntroGate || feedback.status !== 'idle') {
      return;
    }

    const startTime = performance.now();
    const totalMs = MENCONGAK_TIMER_SECONDS * 1000;
    setTimeLeftMs(totalMs);
    setPeekVisible(true);

    const intervalId = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, totalMs - elapsed);
      setTimeLeftMs(remaining);

      if (levelId === 1 && elapsed >= LEVEL1_PEEK_MS) {
        setPeekVisible(false);
      }

      if (remaining <= 0) {
        window.clearInterval(intervalId);
        handleTimeout();
      }
    }, 80);

    return () => window.clearInterval(intervalId);
  }, [subMode, mencongakIntroGate, feedback.status, question.key, levelId, handleTimeout]);

  const advanceToNextQuestion = useCallback(
    (nextStreakValue: number) => {
      const willEnterMencongak = nextStreakValue === BELAJAR_COUNT;
      setQuestion((prev) => generateQuestion(levelId, prev.key));
      setInputVal('');
      setFeedback({ status: 'idle' });
      setTimeLeftMs(MENCONGAK_TIMER_SECONDS * 1000);
      setPeekVisible(true);
      if (willEnterMencongak) {
        setMencongakIntroGate(true);
      }
    },
    [levelId]
  );

  const evaluateAnswer = useCallback(
    (numericAnswer: number) => {
      if (feedback.status !== 'idle' || mencongakIntroGate) return;

      if (numericAnswer === question.answer) {
        const nextStreak = streak + 1;
        playCorrectSound(soundEnabled, nextStreak);
        setStreak(nextStreak);
        setFeedback({ status: 'correct' });
        onRecordAnswer(levelId, true, nextStreak);

        if (nextStreak >= STREAK_TARGET) {
          nextTimeoutRef.current = window.setTimeout(() => {
            onLevelComplete(levelId);
          }, 700);
        } else {
          nextTimeoutRef.current = window.setTimeout(() => {
            advanceToNextQuestion(nextStreak);
          }, 850);
        }
      } else {
        playGentleWrongSound(soundEnabled);
        setStreak(0);
        setFeedback({ status: 'wrong', given: numericAnswer });
        onRecordAnswer(levelId, false, 0);
      }
    },
    [
      advanceToNextQuestion,
      feedback.status,
      levelId,
      mencongakIntroGate,
      onLevelComplete,
      onRecordAnswer,
      question.answer,
      soundEnabled,
      streak,
    ]
  );

  const handleDigit = (digit: string) => {
    if (feedback.status !== 'idle' || mencongakIntroGate) return;
    if (inputVal.length >= 2) return;
    playTapSound(soundEnabled);
    setInputVal((prev) => (prev === '0' ? digit : prev + digit));
  };

  const handleBackspace = () => {
    if (feedback.status !== 'idle' || mencongakIntroGate) return;
    playTapSound(soundEnabled);
    setInputVal((prev) => prev.slice(0, -1));
  };

  const handleSubmitNumpad = () => {
    if (!inputVal) return;
    evaluateAnswer(Number(inputVal));
  };

  const handleContinueAfterWrong = () => {
    playTapSound(soundEnabled);
    setMencongakIntroGate(false);
    advanceToNextQuestion(0);
  };

  const handleDemoJumpMencongak = () => {
    setStreak(BELAJAR_COUNT);
    setQuestion((prev) => generateQuestion(levelId, prev.key));
    setInputVal('');
    setFeedback({ status: 'idle' });
    setMencongakIntroGate(false);
    setTimeLeftMs(MENCONGAK_TIMER_SECONDS * 1000);
    setPeekVisible(true);
  };

  const timeSecondsCeil = Math.ceil(timeLeftMs / 1000);
  const timerPct = Math.max(0, Math.min(100, (timeLeftMs / (MENCONGAK_TIMER_SECONDS * 1000)) * 100));

  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 py-4 sm:py-6">
      {/* Top Workspace Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 rounded-2xl border-2 border-stone-200 border-b-4 bg-white px-4 py-2 text-sm font-bold text-stone-700 hover:bg-stone-50 active:translate-y-0.5 active:border-b-2 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Peta Level</span>
        </button>

        <div className="text-center sm:text-right">
          <p className="text-xs font-extrabold text-stone-500">
            Level {levelMeta.id} · {subMode === 'belajar' ? 'Mode Belajar (Gambar Konkret)' : 'Mode Mencongak (Cepat 7 Detik)'}
          </p>
          <h1 className="font-display text-lg sm:text-xl font-bold text-stone-900">
            {levelMeta.title}
          </h1>
        </div>
      </div>

      {/* 10-Step Streak Bar */}
      <div className="mb-5 rounded-3xl border-2 border-stone-200 bg-white p-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-stone-800">
            {subMode === 'belajar' ? (
              <Eye className="h-4 w-4 text-orange-500" />
            ) : (
              <Zap className="h-4 w-4 text-sky-600" />
            )}
            <span>
              {subMode === 'belajar'
                ? `Tahap 1: Mode Belajar (Soal ${Math.min(streak + 1, BELAJAR_COUNT)} dari ${BELAJAR_COUNT})`
                : `Tahap 2: Mode Mencongak (Soal ${streak - BELAJAR_COUNT + 1} dari ${BELAJAR_COUNT})`}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {demoMode && subMode === 'belajar' && (
              <button
                type="button"
                onClick={handleDemoJumpMencongak}
                className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 hover:bg-sky-100 whitespace-nowrap shrink-0"
              >
                Uji Mencongak (Demo)
              </button>
            )}
            <span className="font-display tabular-nums text-base font-bold text-emerald-700">
              Streak: {streak} / {STREAK_TARGET}
            </span>
          </div>
        </div>

        {/* 10 Segments */}
        <div className="grid grid-cols-10 gap-1.5" aria-label={`Progres streak ${streak} dari 10`}>
          {Array.from({ length: STREAK_TARGET }, (_, idx) => {
            const done = idx < streak;
            const current = idx === streak;
            const isMencongakSlot = idx >= BELAJAR_COUNT;
            return (
              <div
                key={idx}
                className={`h-3.5 rounded-lg transition-all duration-200 ${
                  done
                    ? 'bg-emerald-500'
                    : current
                    ? isMencongakSlot
                      ? 'bg-sky-400 ring-2 ring-sky-200'
                      : 'bg-orange-400 ring-2 ring-orange-200'
                    : isMencongakSlot
                    ? 'bg-sky-100'
                    : 'bg-stone-200'
                }`}
              />
            );
          })}
        </div>

        {/* 7-Second Mencongak Timer Bar */}
        {subMode === 'mencongak' && !mencongakIntroGate && (
          <div className="mt-3 pt-3 border-t border-stone-100">
            <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
              <span className="flex items-center gap-1.5 text-stone-600">
                <Clock className="h-3.5 w-3.5" />
                <span>Sisa Waktu Mencongak</span>
              </span>
              <span
                className={`font-display tabular-nums text-sm ${
                  timeSecondsCeil <= 2 ? 'text-rose-600' : 'text-sky-700'
                }`}
              >
                {timeSecondsCeil} detik
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
              <div
                style={{ width: `${timerPct}%` }}
                className={`h-full rounded-full transition-all duration-75 ${
                  timeSecondsCeil <= 2
                    ? 'bg-rose-500'
                    : timeSecondsCeil <= 4
                    ? 'bg-amber-500'
                    : 'bg-sky-500'
                }`}
              />
            </div>
          </div>
        )}
      </div>

      {/* Transition Gate when entering Mencongak (after 5 Belajar questions) */}
      {mencongakIntroGate ? (
        <div className="rounded-3xl border-2 border-sky-300 bg-white p-8 text-center shadow-sm animate-pop-in">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
            <Zap className="h-8 w-8" />
          </div>
          <p className="mt-4 text-sm font-extrabold text-emerald-700">
            5 Soal Mode Belajar Selesai!
          </p>
          <h2 className="font-display mt-1 text-3xl font-bold text-stone-900">
            Sekarang Mode Mencongak!
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-base font-medium text-stone-600">
            {levelMeta.mencongakTip} Jawab 5 soal berikutnya dalam <strong>7 detik</strong> per soal untuk membuka level selanjutnya.
          </p>
          <button
            type="button"
            onClick={() => {
              playTapSound(soundEnabled);
              setMencongakIntroGate(false);
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl border-2 border-sky-600 border-b-4 bg-sky-500 px-8 py-3.5 text-lg font-extrabold text-white transition-all hover:bg-sky-600 active:translate-y-0.5 active:border-b-2"
          >
            <span>Siap, Mulai Mencongak!</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      ) : (
        /* Main Two-Zone Interactive Play Stage */
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
          {/* Left Stage: Concrete Manipulative / Problem */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border-2 border-stone-200 bg-white p-5 sm:p-7 shadow-xs">
            <div className="mb-3 flex items-center justify-between gap-2 text-xs font-bold text-stone-500">
              <span>
                {subMode === 'belajar' ? levelMeta.belajarTip : levelMeta.mencongakTip}
              </span>
            </div>

            <div className="my-auto py-2 flex items-center justify-center min-h-[240px]">
              <ManipulativeStage
                question={question}
                subMode={subMode}
                isRemediating={isRemediating}
                peekVisible={peekVisible}
              />
            </div>

            {/* Feedback Banner */}
            {feedback.status === 'correct' && (
              <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-800 font-extrabold animate-pop-in">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>Benar sekali! Hebat, streak kamu sekarang {streak}!</span>
              </div>
            )}

            {isRemediating && (
              <div className="mt-4 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 animate-gentle-wiggle">
                <div className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 h-5 w-5 text-amber-600 shrink-0" />
                  <div className="flex-1">
                    <p className="font-extrabold text-stone-900">
                      {feedback.status === 'timeout'
                        ? 'Waktu habis! Tidak apa-apa, yuk lihat caranya di atas.'
                        : `Kamu menjawab ${feedback.given}, jawaban yang tepat adalah ${question.answer}.`}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-stone-700">
                      Perhatikan gambar bantu di atas agar makin paham. Hitungan streak kembali ke 0 untuk berlatih lagi.
                    </p>
                    <button
                      type="button"
                      onClick={handleContinueAfterWrong}
                      className="mt-3 inline-flex items-center gap-2 rounded-xl border-2 border-amber-600 border-b-4 bg-amber-500 px-5 py-2 text-sm font-extrabold text-white hover:bg-amber-600 active:translate-y-0.5 active:border-b-2"
                    >
                      <span>Mengerti, Coba Lagi</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Deck: Touch-Friendly Keypad */}
          <div className="lg:col-span-5 flex flex-col justify-center rounded-3xl border-2 border-stone-200 bg-white p-5 sm:p-6 shadow-xs">
            <TactileKeypad
              inputStyle={levelMeta.inputStyle}
              value={inputVal}
              disabled={feedback.status !== 'idle'}
              onDigit={handleDigit}
              onBackspace={handleBackspace}
              onSubmitDirect={(num) => {
                playTapSound(soundEnabled);
                evaluateAnswer(num);
              }}
              onSubmitNumpad={handleSubmitNumpad}
            />
          </div>
        </div>
      )}
    </div>
  );
}
