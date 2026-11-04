import { useEffect, useMemo, useState } from 'react';
import VirtualKeyboard from './VirtualKeyboard';
import { getTypingGuidance } from '../lib/typingGuidance';

const EXAMPLE = 'The quick brown fox jumps over the lazy dog';
const STEP_MS = 185;
const PRESS_MS = 95;
const RESTART_MS = 1600;

/**
 * Live demo for the landing page: the real on-screen keyboard types the classic
 * pangram by itself, so visitors see the keys press and the hands move before
 * they start a session.
 */
export default function HeroKeyboard() {
  const [index, setIndex] = useState(0);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    if (index >= EXAMPLE.length) {
      const restart = window.setTimeout(() => setIndex(0), RESTART_MS);
      return () => window.clearTimeout(restart);
    }

    setIsPressed(true);
    const release = window.setTimeout(() => setIsPressed(false), PRESS_MS);
    const advance = window.setTimeout(() => setIndex(i => i + 1), STEP_MS);
    return () => {
      window.clearTimeout(release);
      window.clearTimeout(advance);
    };
  }, [index]);

  const current = index < EXAMPLE.length ? EXAMPLE[index] : undefined;
  const next = index + 1 < EXAMPLE.length ? EXAMPLE[index + 1] : undefined;

  const currentGuidance = useMemo(() => getTypingGuidance(current, false), [current]);
  const nextGuidance = useMemo(() => getTypingGuidance(next, false), [next]);

  const pressedCodes = isPressed && currentGuidance.code
    ? [currentGuidance.code, ...(currentGuidance.shiftCode ? [currentGuidance.shiftCode] : [])]
    : [];

  return (
    <div>
      <div className="hm-card p-0 overflow-hidden">
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium hm-text">Live preview</span>
            </div>
            <span className="text-xs hm-text-muted">Watch it type</span>
          </div>

          <p
            className="mb-5 font-mono text-[clamp(0.9rem,2.2vw,1.2rem)] font-medium leading-relaxed tracking-tight"
            aria-label={EXAMPLE}
          >
            {EXAMPLE.split('').map((char, i) => (
              <span
                key={i}
                className={
                  i < index
                    ? 'text-[var(--hm-text)]'
                    : i === index
                      ? 'text-[var(--hm-text)] bg-[var(--hm-primary)]/30 rounded-[3px]'
                      : 'text-[var(--hm-text-muted)] opacity-60'
                }
              >
                {char}
              </span>
            ))}
          </p>

          <VirtualKeyboard
            fitViewport={false}
            pressedCodes={pressedCodes}
            activeCode={isPressed ? currentGuidance.code : null}
            shift={isPressed && Boolean(currentGuidance.shiftCode)}
            nextCode={nextGuidance.code}
            nextShiftCode={nextGuidance.shiftCode}
            nextFingers={nextGuidance.fingers}
          />
        </div>
      </div>
      <p className="mt-4 text-xs hm-text-muted text-center">
        A real keyboard preview — press “Start practice” to type it yourself
      </p>
    </div>
  );
}
