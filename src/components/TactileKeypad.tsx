import { useEffect } from 'react';
import { Check, Delete } from 'lucide-react';
import { InputStyle } from '../types/gasing';

interface TactileKeypadProps {
  inputStyle: InputStyle;
  value: string;
  disabled: boolean;
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onSubmitDirect: (num: number) => void;
  onSubmitNumpad: () => void;
}

export function TactileKeypad({
  inputStyle,
  value,
  disabled,
  onDigit,
  onBackspace,
  onSubmitDirect,
  onSubmitNumpad,
}: TactileKeypadProps) {
  useEffect(() => {
    if (disabled) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (inputStyle === 'grid1to10') {
        if (e.key >= '1' && e.key <= '9') {
          onSubmitDirect(Number(e.key));
        } else if (e.key === '0') {
          onSubmitDirect(10);
        }
      } else {
        if (e.key >= '0' && e.key <= '9') {
          onDigit(e.key);
        } else if (e.key === 'Backspace') {
          onBackspace();
        } else if (e.key === 'Enter' && value.length > 0) {
          onSubmitNumpad();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [disabled, inputStyle, onBackspace, onDigit, onSubmitDirect, onSubmitNumpad, value]);

  if (inputStyle === 'grid1to10') {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    return (
      <div className="w-full">
        <p className="mb-3 text-center text-sm font-bold text-stone-500">
          Ketuk jawabanmu (1–10)
        </p>
        <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
          {numbers.map((num) => (
            <button
              key={num}
              type="button"
              disabled={disabled}
              onClick={() => onSubmitDirect(num)}
              className="font-display tabular-nums flex min-h-[58px] sm:min-h-[64px] items-center justify-center rounded-2xl border-2 border-stone-200 border-b-4 bg-white text-2xl sm:text-3xl font-bold text-stone-800 shadow-xs transition-all duration-100 hover:border-orange-300 hover:bg-orange-50 active:translate-y-0.5 active:border-b-2 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              {num}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Numpad 0-9 for 2-digit / open answers (Levels 4, 5, 7, 8)
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Answer Preview Box */}
      <div className="mb-3.5 flex items-center justify-between gap-3 rounded-2xl border-2 border-stone-200 bg-stone-50 px-4 py-2.5">
        <span className="text-sm font-bold text-stone-500">Jawabanmu:</span>
        <div className="font-display tabular-nums min-w-[76px] rounded-xl bg-white px-4 py-1 text-center text-3xl font-bold text-stone-900 border border-stone-200">
          {value || <span className="text-stone-300">?</span>}
        </div>
      </div>

      {/* 0-9 Grid */}
      <div className="grid grid-cols-3 gap-2.5">
        {keys.map((digit) => (
          <button
            key={digit}
            type="button"
            disabled={disabled}
            onClick={() => onDigit(digit)}
            className="font-display tabular-nums flex min-h-[56px] items-center justify-center rounded-2xl border-2 border-stone-200 border-b-4 bg-white text-2xl font-bold text-stone-800 transition-all duration-100 hover:border-orange-300 hover:bg-orange-50 active:translate-y-0.5 active:border-b-2 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            {digit}
          </button>
        ))}

        {/* Backspace */}
        <button
          type="button"
          disabled={disabled || value.length === 0}
          onClick={onBackspace}
          aria-label="Hapus angka"
          className="flex min-h-[56px] items-center justify-center gap-1.5 rounded-2xl border-2 border-stone-200 border-b-4 bg-stone-100 text-base font-bold text-stone-700 transition-all duration-100 hover:bg-stone-200 active:translate-y-0.5 active:border-b-2 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        >
          <Delete className="h-5 w-5" />
          <span>Hapus</span>
        </button>

        {/* Zero */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => onDigit('0')}
          className="font-display tabular-nums flex min-h-[56px] items-center justify-center rounded-2xl border-2 border-stone-200 border-b-4 bg-white text-2xl font-bold text-stone-800 transition-all duration-100 hover:border-orange-300 hover:bg-orange-50 active:translate-y-0.5 active:border-b-2 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        >
          0
        </button>

        {/* Submit */}
        <button
          type="button"
          disabled={disabled || value.length === 0}
          onClick={onSubmitNumpad}
          className="flex min-h-[56px] items-center justify-center gap-1.5 rounded-2xl border-2 border-emerald-600 border-b-4 bg-emerald-500 text-lg font-extrabold text-white transition-all duration-100 hover:bg-emerald-600 active:translate-y-0.5 active:border-b-2 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          <Check className="h-5 w-5 stroke-[3]" />
          <span>Jawab</span>
        </button>
      </div>
    </div>
  );
}
