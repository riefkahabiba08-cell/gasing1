import { useState, useEffect } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { GasingQuestion, Level1Object, SubMode } from '../types/gasing';

interface ManipulativeStageProps {
  question: GasingQuestion;
  subMode: SubMode;
  isRemediating: boolean;
  peekVisible: boolean; // Used for Level 1 Mencongak 2-second peek
}

/* ---------- Cute Custom SVG Concrete Objects ---------- */

function AppleSvg({ index }: { index?: number }) {
  return (
    <div className="relative flex items-center justify-center">
      <svg viewBox="0 0 64 64" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-xs">
        <path d="M32 16 C32 10, 36 6, 40 6" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M33 14 C39 8, 48 10, 45 17 C41 19, 36 18, 33 14 Z" fill="#22C55E" />
        <path
          d="M32 18 C22 14, 10 21, 12 35 C14 48, 22 57, 29 56 C31 56, 32 54, 32 54 C32 54, 33 56, 35 56 C42 57, 50 48, 52 35 C54 21, 42 14, 32 18 Z"
          fill="#EF4444"
        />
        <ellipse cx="22" cy="28" rx="4" ry="7" transform="rotate(-20 22 28)" fill="#FCA5A5" opacity="0.65" />
      </svg>
      {index !== undefined && (
        <span className="font-display tabular-nums absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white shadow-sm">
          {index}
        </span>
      )}
    </div>
  );
}

function StarSvg({ index }: { index?: number }) {
  return (
    <div className="relative flex items-center justify-center">
      <svg viewBox="0 0 64 64" className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-xs">
        <path
          d="M32 6 L39.5 22.5 L57.5 24.8 L44.2 37.2 L47.8 55 L32 46.2 L16.2 55 L19.8 37.2 L6.5 24.8 L24.5 22.5 Z"
          fill="#FBBF24"
          stroke="#D97706"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="27" cy="31" r="2.2" fill="#78350F" />
        <circle cx="37" cy="31" r="2.2" fill="#78350F" />
        <path d="M28.5 36.5 Q32 39.5 35.5 36.5" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
      {index !== undefined && (
        <span className="font-display tabular-nums absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white shadow-sm">
          {index}
        </span>
      )}
    </div>
  );
}

function MarbleSvg({
  color = 'blue',
  index,
}: {
  color?: 'red' | 'blue';
  index?: number;
}) {
  const fill = color === 'red' ? '#EF4444' : '#0EA5E9';
  const ring = color === 'red' ? '#B91C1C' : '#0369A1';
  const shine = color === 'red' ? '#FECACA' : '#BAE6FD';

  return (
    <div className="relative flex items-center justify-center">
      <svg viewBox="0 0 48 48" className="h-10 w-10 sm:h-12 sm:w-12 drop-shadow-xs">
        <circle cx="24" cy="24" r="19" fill={fill} stroke={ring} strokeWidth="2.5" />
        <path d="M13 28 Q22 18 34 25" stroke={shine} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.65" />
        <circle cx="17" cy="15" r="4.5" fill="#FFFFFF" opacity="0.8" />
      </svg>
      {index !== undefined && (
        <span className="font-display tabular-nums absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[11px] font-bold text-white shadow-sm">
          {index}
        </span>
      )}
    </div>
  );
}

function Level1Item({ type, index }: { type: Level1Object; index?: number }) {
  if (type === 'apple') return <AppleSvg index={index} />;
  if (type === 'star') return <StarSvg index={index} />;
  return <MarbleSvg color="blue" index={index} />;
}

/* ---------- Popsicle Stick & Bundle SVGs (Levels 4 & 7) ---------- */

function StickBundleTen({
  crossedCount = 0,
  opened = false,
}: {
  crossedCount?: number;
  opened?: boolean;
}) {
  const sticks = Array.from({ length: 10 }, (_, i) => i);
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-end justify-center rounded-2xl border-2 border-amber-200 bg-amber-50/70 px-4 py-3">
        <div className="flex items-center gap-1">
          {sticks.map((i) => {
            const isTaken = i < crossedCount;
            return (
              <div
                key={i}
                className={`relative h-20 w-2.5 sm:h-24 sm:w-3 rounded-full border transition-all duration-300 ${
                  isTaken
                    ? 'border-rose-300 bg-rose-100 opacity-45'
                    : 'border-amber-600/40 bg-amber-300 shadow-2xs'
                }`}
              >
                {isTaken && (
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-black text-rose-600">
                    ×
                  </span>
                )}
              </div>
            );
          })}
        </div>
        {/* Ribbon band around bundle */}
        {!opened && (
          <div className="pointer-events-none absolute left-2 right-2 top-1/2 -translate-y-1/2 h-4 rounded-md bg-rose-500 border border-rose-700/30 shadow-xs flex items-center justify-center">
            <span className="font-display text-[11px] font-bold text-white tracking-wide">
              IKATAN 10
            </span>
          </div>
        )}
      </div>
      <span className="mt-1.5 text-xs font-extrabold text-amber-800">
        {opened ? `10 diambil ${crossedCount} = sisa ${10 - crossedCount}` : '1 Ikatan = 10 stik'}
      </span>
    </div>
  );
}

function LooseSticks({ count, highlight = false }: { count: number; highlight?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`flex items-center gap-1.5 rounded-2xl border-2 px-4 py-3 min-h-[108px] sm:min-h-[124px] ${
          highlight ? 'border-emerald-300 bg-emerald-50' : 'border-stone-200 bg-stone-50'
        }`}
      >
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            className="h-20 w-2.5 sm:h-24 sm:w-3 rounded-full border border-emerald-600/40 bg-emerald-300 shadow-2xs"
          />
        ))}
      </div>
      <span className="mt-1.5 text-xs font-extrabold text-emerald-800">
        {count} stik satuan
      </span>
    </div>
  );
}

/* ---------- Ten-Frame Component (Levels 3 & 5) ---------- */

function TenFrame({
  filled,
  transferredCount = 0,
  showEmptyNumbers = false,
  highlightRemaining = false,
  tokenColor = 'orange',
  label,
}: {
  filled: number;
  transferredCount?: number;
  showEmptyNumbers?: boolean;
  highlightRemaining?: boolean;
  tokenColor?: 'orange' | 'violet' | 'emerald';
  label?: string;
}) {
  const cells = Array.from({ length: 10 }, (_, idx) => idx);

  const tokenClasses =
    tokenColor === 'orange'
      ? 'bg-orange-500 border-orange-700'
      : tokenColor === 'violet'
      ? 'bg-violet-500 border-violet-700'
      : 'bg-emerald-500 border-emerald-700';

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-5 gap-2 rounded-2xl border-2 border-stone-300 bg-white p-3 shadow-xs">
        {cells.map((idx) => {
          const isOriginalFilled = idx < filled;
          const isTransferred = idx >= filled && idx < filled + transferredCount;
          const emptyIndex = idx - filled + 1;

          return (
            <div
              key={idx}
              className={`flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-xl border-2 transition-all duration-300 ${
                isOriginalFilled || isTransferred
                  ? 'border-stone-200 bg-stone-50'
                  : showEmptyNumbers
                  ? 'border-dashed border-emerald-400 bg-emerald-50'
                  : 'border-dashed border-stone-300 bg-stone-50/50'
              }`}
            >
              {isOriginalFilled && (
                <div
                  className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full border-b-4 shadow-xs ${tokenClasses} ${
                    highlightRemaining ? 'ring-2 ring-amber-400' : ''
                  }`}
                />
              )}
              {isTransferred && (
                <div className="animate-pop-in h-8 w-8 sm:h-9 sm:w-9 rounded-full border-b-4 border-emerald-700 bg-emerald-500 shadow-xs" />
              )}
              {!isOriginalFilled && !isTransferred && showEmptyNumbers && (
                <span className="font-display tabular-nums text-base font-bold text-emerald-700">
                  {emptyIndex}
                </span>
              )}
            </div>
          );
        })}
      </div>
      {label && <span className="mt-1.5 text-xs font-bold text-stone-600">{label}</span>}
    </div>
  );
}

/* ---------- Balloon SVG (Level 6) ---------- */

const BALLOON_COLORS = [
  { fill: '#F43F5E', stroke: '#BE123C' },
  { fill: '#0EA5E9', stroke: '#0369A1' },
  { fill: '#F59E0B', stroke: '#B45309' },
  { fill: '#10B981', stroke: '#047857' },
  { fill: '#8B5CF6', stroke: '#6D28D9' },
];

function BalloonSvg({
  popped,
  colorIdx,
  countIndex,
}: {
  popped: boolean;
  colorIdx: number;
  countIndex?: number;
}) {
  const palette = BALLOON_COLORS[colorIdx % BALLOON_COLORS.length];

  if (popped) {
    return (
      <div className="relative flex flex-col items-center opacity-55">
        <svg viewBox="0 0 56 76" className="h-16 w-12 sm:h-20 sm:w-14">
          <ellipse
            cx="28"
            cy="26"
            rx="18"
            ry="22"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          <path d="M16 16 L40 36 M40 16 L16 36" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="text-[11px] font-extrabold text-rose-600">Meletus</span>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center animate-gentle-float">
      <svg viewBox="0 0 56 76" className="h-16 w-12 sm:h-20 sm:w-14 drop-shadow-xs">
        <path d="M28 48 Q26 60 30 72" stroke="#78716C" strokeWidth="2" fill="none" />
        <polygon points="24,49 32,49 28,44" fill={palette.fill} />
        <ellipse cx="28" cy="26" rx="18" ry="22" fill={palette.fill} stroke={palette.stroke} strokeWidth="2" />
        <ellipse cx="21" cy="18" rx="4" ry="7" transform="rotate(-20 21 18)" fill="#FFFFFF" opacity="0.55" />
      </svg>
      {countIndex !== undefined && (
        <span className="font-display tabular-nums absolute top-4 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-stone-900 shadow-sm">
          {countIndex}
        </span>
      )}
    </div>
  );
}

/* ---------- Main Manipulative Stage ---------- */

export function ManipulativeStage({
  question,
  subMode,
  isRemediating,
  peekVisible,
}: ManipulativeStageProps) {
  const [showL5Split, setShowL5Split] = useState(false);
  const [showL7Split, setShowL7Split] = useState(false);

  // Reset interactive hints when question changes
  useEffect(() => {
    setShowL5Split(false);
    setShowL7Split(false);
  }, [question.key]);

  const showConcrete = subMode === 'belajar' || isRemediating;

  /* --- LEVEL 1 --- */
  if (question.level === 1) {
    const showObjects = subMode === 'belajar' || isRemediating || peekVisible;
    return (
      <div className="flex flex-col items-center justify-center w-full">
        <div className="relative h-56 sm:h-64 w-full max-w-lg rounded-3xl border-2 border-orange-200 bg-orange-50/40 overflow-hidden">
          {showObjects ? (
            <div className="relative h-full w-full">
              {question.positions.map((pos, idx) => (
                <div
                  key={idx}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: `translate(-50%, -50%) rotate(${pos.rot}deg)`,
                  }}
                  className="absolute transition-transform duration-200"
                >
                  <Level1Item
                    type={question.objectType}
                    index={isRemediating ? idx + 1 : undefined}
                  />
                </div>
              ))}
              {subMode === 'mencongak' && peekVisible && !isRemediating && (
                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-xl bg-amber-900/85 px-3 py-1 text-xs font-bold text-white">
                  <Eye className="h-3.5 w-3.5" />
                  <span>Lihat cepat! (2 detik)</span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center animate-pop-in">
              <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <Eye className="h-7 w-7" />
              </div>
              <p className="font-display text-xl sm:text-2xl font-bold text-stone-800">
                Gambar disembunyikan!
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-500">
                Ada berapa benda yang kamu lihat tadi?
              </p>
            </div>
          )}
        </div>

        <p className="font-display mt-4 text-xl sm:text-2xl font-bold text-stone-800 text-center">
          {isRemediating
            ? `Jumlahnya ada ${question.count}! Yuk hitung angka 1 sampai ${question.count}.`
            : question.promptText}
        </p>
      </div>
    );
  }

  /* --- LEVEL 2 --- */
  if (question.level === 2) {
    return (
      <div className="flex flex-col items-center justify-center w-full gap-4">
        {showConcrete ? (
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <div className="flex flex-col items-center rounded-2xl border-2 border-rose-200 bg-rose-50/70 p-4">
              <div className="flex flex-wrap max-w-[190px] justify-center gap-2">
                {Array.from({ length: question.redCount }, (_, i) => (
                  <MarbleSvg
                    key={i}
                    color="red"
                    index={isRemediating ? i + 1 : undefined}
                  />
                ))}
              </div>
              <span className="mt-2 text-xs font-extrabold text-rose-700">
                {question.redCount} Merah
              </span>
            </div>

            <span className="font-display text-4xl font-bold text-stone-400">+</span>

            <div className="flex flex-col items-center rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4">
              <div className="flex flex-wrap max-w-[190px] justify-center gap-2">
                {Array.from({ length: question.blueCount }, (_, i) => (
                  <MarbleSvg
                    key={i}
                    color="blue"
                    index={isRemediating ? question.redCount + i + 1 : undefined}
                  />
                ))}
              </div>
              <span className="mt-2 text-xs font-extrabold text-sky-700">
                {question.blueCount} Biru
              </span>
            </div>
          </div>
        ) : null}

        <div className="font-display tabular-nums text-4xl sm:text-5xl font-bold text-stone-900 tracking-wide">
          {question.redCount} + {question.blueCount} ={' '}
          <span className={isRemediating ? 'text-emerald-600' : 'text-orange-500'}>
            {isRemediating ? question.answer : '?'}
          </span>
        </div>
      </div>
    );
  }

  /* --- LEVEL 3 --- */
  if (question.level === 3) {
    return (
      <div className="flex flex-col items-center justify-center w-full gap-4">
        {showConcrete ? (
          <TenFrame
            filled={question.filled}
            showEmptyNumbers={isRemediating}
            tokenColor="orange"
            label={`Terisi ${question.filled} kotak dari 10`}
          />
        ) : null}

        <div className="font-display tabular-nums text-3xl sm:text-5xl font-bold text-stone-900 text-center">
          {question.filled} +{' '}
          <span
            className={`inline-flex min-w-[52px] items-center justify-center rounded-xl border-2 px-3 py-0.5 ${
              isRemediating
                ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                : 'border-dashed border-orange-400 bg-orange-50 text-orange-600'
            }`}
          >
            {isRemediating ? question.answer : '?'}
          </span>{' '}
          = 10
        </div>
        {isRemediating && (
          <p className="text-sm font-bold text-emerald-700 text-center">
            Ada {question.answer} kotak kosong! Pasangan 10 dari {question.filled} adalah {question.answer}.
          </p>
        )}
      </div>
    );
  }

  /* --- LEVEL 4 --- */
  if (question.level === 4) {
    return (
      <div className="flex flex-col items-center justify-center w-full gap-4">
        {showConcrete ? (
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
            <StickBundleTen />
            <span className="font-display text-3xl font-bold text-stone-400">+</span>
            <LooseSticks count={question.ones} highlight />
          </div>
        ) : null}

        <div className="font-display tabular-nums text-3xl sm:text-5xl font-bold text-stone-900 text-center">
          {subMode === 'mencongak' && !isRemediating ? (
            <span>
              10 + {question.ones} = <span className="text-orange-500">?</span>
            </span>
          ) : isRemediating ? (
            <span>
              <span className="text-amber-600">10</span> +{' '}
              <span className="text-emerald-600">{question.ones}</span> ={' '}
              <span className="text-stone-900 underline decoration-amber-400">
                {question.answer}
              </span>
            </span>
          ) : (
            <span>1 puluhan + {question.ones} satuan = ?</span>
          )}
        </div>
      </div>
    );
  }

  /* --- LEVEL 5 --- */
  if (question.level === 5) {
    const animateSplit = isRemediating || showL5Split;
    return (
      <div className="flex flex-col items-center justify-center w-full gap-4">
        {showConcrete ? (
          <>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <TenFrame
                filled={question.a}
                transferredCount={animateSplit ? question.needForTen : 0}
                tokenColor="orange"
                label={
                  animateSplit
                    ? `${question.a} + ${question.needForTen} = 10`
                    : `Kotak 1: ${question.a}`
                }
              />
              <span className="font-display text-3xl font-bold text-stone-400">+</span>
              <TenFrame
                filled={animateSplit ? question.remainder : question.b}
                tokenColor="violet"
                label={
                  animateSplit
                    ? `Sisa di Kotak 2: ${question.remainder}`
                    : `Kotak 2: ${question.b}`
                }
              />
            </div>

            {!isRemediating && (
              <button
                type="button"
                onClick={() => setShowL5Split((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-300 bg-violet-50 px-4 py-2 text-sm font-bold text-violet-800 transition-colors hover:bg-violet-100"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {showL5Split
                    ? 'Sembunyikan Bantuan Pecah 10'
                    : `Lihat Petunjuk: Pecah ${question.b} jadi ${question.needForTen} + ${question.remainder}`}
                </span>
              </button>
            )}

            {animateSplit && (
              <div className="rounded-2xl border border-violet-200 bg-violet-50/70 px-4 py-2.5 text-center text-sm sm:text-base font-bold text-violet-900">
                <span>
                  {question.b} dipecah menjadi{' '}
                  <span className="text-emerald-700">{question.needForTen}</span> dan{' '}
                  <span className="text-violet-700">{question.remainder}</span>.{' '}
                </span>
                <span>
                  {question.a} + {question.needForTen} = 10, lalu 10 + {question.remainder} ={' '}
                  {isRemediating ? question.answer : '?'}
                </span>
              </div>
            )}
          </>
        ) : null}

        <div className="font-display tabular-nums text-4xl sm:text-5xl font-bold text-stone-900">
          {question.a} + {question.b} ={' '}
          <span className={isRemediating ? 'text-emerald-600' : 'text-orange-500'}>
            {isRemediating ? question.answer : '?'}
          </span>
        </div>
      </div>
    );
  }

  /* --- LEVEL 6 --- */
  if (question.level === 6) {
    const remaining = question.total - question.subtract;
    return (
      <div className="flex flex-col items-center justify-center w-full gap-4">
        {showConcrete ? (
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 rounded-2xl border-2 border-pink-200 bg-pink-50/50 px-5 py-4">
            {Array.from({ length: question.total }, (_, i) => {
              const isPopped = i >= remaining;
              return (
                <BalloonSvg
                  key={i}
                  popped={isPopped}
                  colorIdx={i}
                  countIndex={isRemediating && !isPopped ? i + 1 : undefined}
                />
              );
            })}
          </div>
        ) : null}

        <div className="font-display tabular-nums text-4xl sm:text-5xl font-bold text-stone-900">
          {question.total} - {question.subtract} ={' '}
          <span className={isRemediating ? 'text-emerald-600' : 'text-pink-600'}>
            {isRemediating ? question.answer : '?'}
          </span>
        </div>
        {isRemediating && (
          <p className="text-sm font-bold text-stone-600 text-center">
            Dari {question.total} balon, {question.subtract} meletus. Balon yang tersisa ada {question.answer}.
          </p>
        )}
      </div>
    );
  }

  /* --- LEVEL 7 --- */
  if (question.level === 7) {
    const animateTake = isRemediating || showL7Split;
    return (
      <div className="flex flex-col items-center justify-center w-full gap-4">
        {showConcrete ? (
          <>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
              <StickBundleTen
                opened={animateTake}
                crossedCount={animateTake ? question.subtrahend : 0}
              />
              <span className="font-display text-3xl font-bold text-stone-400">+</span>
              <LooseSticks count={question.ones} highlight />
            </div>

            {!isRemediating && (
              <button
                type="button"
                onClick={() => setShowL7Split((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-100"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {showL7Split
                    ? 'Sembunyikan Petunjuk'
                    : `Lihat Cara GASING: Ambil ${question.subtrahend} dari 10`}
                </span>
              </button>
            )}

            {animateTake && (
              <div className="rounded-2xl border border-teal-200 bg-teal-50/70 px-4 py-2.5 text-center text-sm sm:text-base font-bold text-teal-900">
                Ambil {question.subtrahend} dari ikatan 10 (sisa{' '}
                <span className="text-amber-700">{question.leftFromTen}</span>), lalu gabung{' '}
                {question.leftFromTen} + {question.ones} ={' '}
                {isRemediating ? question.answer : '?'}
              </div>
            )}
          </>
        ) : null}

        <div className="font-display tabular-nums text-4xl sm:text-5xl font-bold text-stone-900">
          {question.minuend} - {question.subtrahend} ={' '}
          <span className={isRemediating ? 'text-emerald-600' : 'text-teal-600'}>
            {isRemediating ? question.answer : '?'}
          </span>
        </div>
      </div>
    );
  }

  /* --- LEVEL 8: 2-Digit Left-to-Right (Yellow Tens, Green Ones) --- */
  return (
    <div className="flex flex-col items-center justify-center w-full gap-4">
      {showConcrete ? (
        <div className="flex flex-col items-center gap-3 w-full max-w-md">
          {/* Color-coded place value equation */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 rounded-2xl border-2 border-stone-200 bg-stone-50 px-6 py-4">
            <div className="font-display tabular-nums flex items-center text-4xl sm:text-5xl font-bold tracking-wider">
              <span className="rounded-xl bg-amber-200/90 px-2.5 py-1 text-amber-950">
                {question.tensA}
              </span>
              <span className="ml-1 rounded-xl bg-emerald-200/90 px-2.5 py-1 text-emerald-950">
                {question.onesA}
              </span>
            </div>

            <span className="font-display text-3xl sm:text-4xl font-bold text-stone-500">+</span>

            <div className="font-display tabular-nums flex items-center text-4xl sm:text-5xl font-bold tracking-wider">
              <span className="rounded-xl bg-amber-200/90 px-2.5 py-1 text-amber-950">
                {question.tensB}
              </span>
              <span className="ml-1 rounded-xl bg-emerald-200/90 px-2.5 py-1 text-emerald-950">
                {question.onesB}
              </span>
            </div>
          </div>

          {/* Left-to-right guidance cards */}
          <div className="grid grid-cols-2 gap-3 w-full">
            <div className="rounded-xl border border-amber-300 bg-amber-100/70 px-3 py-2.5 text-center">
              <p className="text-xs font-extrabold text-amber-900">1. Kiri: Puluhan (Kuning)</p>
              <p className="font-display tabular-nums mt-0.5 text-lg font-bold text-amber-950">
                {question.tensA}0 + {question.tensB}0 ={' '}
                {isRemediating ? question.tensSum : '?'}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-300 bg-emerald-100/70 px-3 py-2.5 text-center">
              <p className="text-xs font-extrabold text-emerald-900">2. Kanan: Satuan (Hijau)</p>
              <p className="font-display tabular-nums mt-0.5 text-lg font-bold text-emerald-950">
                {question.onesA} + {question.onesB} ={' '}
                {isRemediating ? question.onesSum : '?'}
              </p>
            </div>
          </div>

          {isRemediating && (
            <p className="font-display tabular-nums text-lg font-bold text-stone-800">
              Gabungkan: {question.tensSum} + {question.onesSum} ={' '}
              <span className="text-emerald-600">{question.answer}</span>
            </p>
          )}
        </div>
      ) : (
        <div className="font-display tabular-nums text-4xl sm:text-5xl font-bold text-stone-900">
          {question.a} + {question.b} = <span className="text-amber-600">?</span>
        </div>
      )}
    </div>
  );
}
