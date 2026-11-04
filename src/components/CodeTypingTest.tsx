import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AlertTriangle, Keyboard } from 'lucide-react'
import Result from './Result'
import { tokenizeCode, TOKEN_COLORS } from '../lib/codeHighlight'
import { CODE_LANGUAGES, type CodeLanguage } from '../lib/codeSamples'

interface CodeTypingTestProps {
  text: string
  eclipsedTime: number
  language: CodeLanguage
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="px-4 py-2.5">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">{label}</div>
      <div className="mt-0.5 font-mono text-lg font-semibold text-gray-100">{value}</div>
    </div>
  )
}

export default function CodeTypingTest({ text, eclipsedTime, language }: CodeTypingTestProps) {
  const [userInput, setUserInput] = useState('')
  const [timer, setTimer] = useState(0)
  const [isStarted, setIsStarted] = useState(false)
  const [accuracy, setAccuracy] = useState(0)
  const [wpm, setWpm] = useState(0)
  const [wpmHistory, setWpmHistory] = useState<number[]>([])
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [mistakes, setMistakes] = useState(0)
  const [totalKeystrokes, setTotalKeystrokes] = useState(0)
  const [hasMistake, setHasMistake] = useState(false)
  const [showMistakeAlert, setShowMistakeAlert] = useState(false)

  const codeRef = useRef<HTMLDivElement>(null)
  const activeLineRef = useRef<HTMLDivElement>(null)

  const tokenKinds = useMemo(() => tokenizeCode(text, language), [text, language])

  // Each line keeps its start offset in the source so the caret can be mapped
  // back onto a single character.
  const lineData = useMemo(() => {
    let offset = 0
    return text.split('\n').map((line) => {
      const start = offset
      offset += line.length + '\n'.length
      return { line, start }
    })
  }, [text])

  const caretIndex = userInput.length
  const currentLine = userInput.split('\n').length
  const currentColumn = caretIndex - (userInput.lastIndexOf('\n') + 1)
  const percent = text.length ? Math.min(100, Math.round((caretIndex / text.length) * 100)) : 0
  const timePercent = Number.isFinite(eclipsedTime) && eclipsedTime > 0
    ? Math.min(100, (timer / eclipsedTime) * 100)
    : 0
  const fileName = CODE_LANGUAGES.find((entry) => entry.id === language)?.file ?? 'snippet.txt'

  // Keep the line being typed in view, so pressing Enter visibly moves down
  // even when the snippet is taller than the editor.
  useEffect(() => {
    const container = codeRef.current
    const line = activeLineRef.current
    if (!container || !line) return
    const top = line.offsetTop
    const bottom = top + line.offsetHeight
    if (top < container.scrollTop) {
      container.scrollTop = top
    } else if (bottom > container.scrollTop + container.clientHeight) {
      container.scrollTop = bottom - container.clientHeight
    }
  }, [currentLine, caretIndex])

  const handleSubmit = useCallback(() => {
    if (!isStarted) {
      setIsStarted(true)
      return
    }

    const wordPerMinute = Math.round(
      userInput.split(' ').length / (timer / 60)
    )
    setWpm(Number.isFinite(wordPerMinute) ? wordPerMinute : 0)

    const finalAccuracy = totalKeystrokes > 0 ?
      Math.round(((totalKeystrokes - mistakes) / totalKeystrokes) * 100) : 0
    setAccuracy(Number.isFinite(finalAccuracy) ? finalAccuracy : 0)

    setIsSubmitted(true)
  }, [isStarted, timer, userInput, mistakes, totalKeystrokes])

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setUserInput('')
      setTimer(0)
      setIsStarted(false)
      setAccuracy(0)
      setWpm(0)
      setIsSubmitted(false)
      setMistakes(0)
      setTotalKeystrokes(0)
      setHasMistake(false)
      setShowMistakeAlert(false)
      return
    }

    if (event.key === 'Enter' && !isStarted) {
      handleSubmit()
      return
    }

    if (!isStarted) {
      setIsStarted(true)
    }

    if (hasMistake && event.key !== 'Backspace') {
      event.preventDefault()
      setShowMistakeAlert(true)
      setTimeout(() => setShowMistakeAlert(false), 2000)
      return
    }

    const expectedChar = text[userInput.length]
    const isBackspace = event.key === 'Backspace'

    // Handle special keys
    if (event.key === 'Tab') {
      event.preventDefault()
      setUserInput(prev => prev + '    ') // Add 4 spaces for tab
      return
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      setUserInput(prev => {
        const newInput = prev + '\n'
        if (expectedChar !== '\n') {
          setMistakes(prev => prev + 1)
          setHasMistake(true)
          setShowMistakeAlert(true)
          setTimeout(() => setShowMistakeAlert(false), 2000)
        }
        setTotalKeystrokes(prev => prev + 1)
        return newInput
      })
      return
    }

    if (isBackspace) {
      setUserInput(prev => {
        const newInput = prev.slice(0, -1)
        if (hasMistake && newInput.length === prev.length - 1) {
          setHasMistake(false)
          setShowMistakeAlert(false)
        }
        return newInput
      })
    } else {
      // Get the actual character to type
      let charToType = event.key

      // Handle special cases
      if (event.key === ' ') {
        charToType = ' '
      } else if (event.key.length === 1) {
        // Only process single character keys
        charToType = event.key
      } else {
        // Skip other special keys
        return
      }

      setUserInput(prev => {
        const newInput = prev + charToType
        if (expectedChar !== charToType) {
          setMistakes(prev => prev + 1)
          setHasMistake(true)
          setShowMistakeAlert(true)
          setTimeout(() => setShowMistakeAlert(false), 2000)
        }

        setTotalKeystrokes(prev => prev + 1)
        return newInput
      })
    }
  }, [handleSubmit, isStarted, text, userInput.length, hasMistake])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (isStarted && !isSubmitted) {
      const interval = setInterval(() => {
        setTimer(prev => prev + 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isStarted, isSubmitted])

  useEffect(() => {
    if (isStarted && !isSubmitted) {
      const wordPerMinute = Math.round(
        userInput.split(' ').length / (timer / 60)
      )
      const currentWpm = Number.isFinite(wordPerMinute) ? wordPerMinute : 0
      setWpm(currentWpm)
      setWpmHistory(prev => [...prev, currentWpm])

      const accuracy = totalKeystrokes > 0 ?
        Math.round(((totalKeystrokes - mistakes) / totalKeystrokes) * 100) : 0
      setAccuracy(Number.isFinite(accuracy) ? accuracy : 0)
    }
  }, [timer, userInput, isStarted, isSubmitted, mistakes, totalKeystrokes])

  useEffect(() => {
    if (!(eclipsedTime === 0) && timer === eclipsedTime) {
      handleSubmit()
      setIsSubmitted(true)
    }
  }, [eclipsedTime, handleSubmit, timer])

  if (isSubmitted) {
    return (
      <div className="h-full overflow-y-auto">
        <Result
          wpm={wpm}
          accuracy={accuracy}
          wpmHistory={wpmHistory}
          currentErrorMap={new Map()}
          currentTotalErrors={mistakes}
        />
      </div>
    )
  }

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      {/* Mistake Alert */}
      {showMistakeAlert && (
        <div className="fixed top-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-red-400/40 bg-red-500 px-4 py-2 text-sm font-medium text-white shadow-lg animate-fade-in">
          <AlertTriangle size={16} aria-hidden="true" />
          Fix the mistake before continuing
        </div>
      )}

      {/* Code editor */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
        {/* Window chrome */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#161b22] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex shrink-0 gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="truncate font-mono text-xs text-gray-400">{fileName}</span>
          </div>
          <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-gray-500">
            <span>Ln {currentLine}, Col {currentColumn + 1}</span>
            <span className="hidden sm:inline">{percent}%</span>
          </div>
        </div>

        {/* Timer progress */}
        {eclipsedTime !== Infinity && (
          <div className="h-1 w-full shrink-0 bg-white/5">
            <div
              className="h-full bg-primary transition-[width] duration-500 ease-linear"
              style={{ width: `${timePercent}%` }}
            />
          </div>
        )}

        <div
          ref={codeRef}
          className="relative min-h-0 flex-1 overflow-y-auto py-3 font-mono text-[15px] leading-7 sm:text-[17px] sm:leading-8"
        >
          {lineData.map(({ line, start }, lineIndex) => {
            const isActiveLine = lineIndex === currentLine - 1

            return (
              <div
                key={lineIndex}
                ref={isActiveLine ? activeLineRef : undefined}
                className={`flex transition-colors ${isActiveLine ? 'bg-white/[0.04]' : ''}`}
              >
                <span
                  className={`w-12 shrink-0 select-none pr-4 text-right tabular-nums sm:w-14 ${
                    isActiveLine ? 'text-primary' : 'text-gray-600'
                  }`}
                >
                  {lineIndex + 1}
                </span>
                <span className="min-w-0 flex-1 whitespace-pre-wrap break-words pr-5">
                  {[...line].map((char, i) => {
                    const index = start + i
                    const typed = index < caretIndex
                    const isIncorrect = typed && userInput[index] !== char
                    const isCurrent = index === caretIndex
                    const color = isIncorrect ? '#f87171' : TOKEN_COLORS[tokenKinds[index] ?? 'plain']

                    return (
                      <span
                        key={i}
                        style={{ color }}
                        className={`${
                          isIncorrect
                            ? 'rounded-[2px] bg-red-500/20'
                            : typed
                              ? ''
                              : 'opacity-40'
                        } ${isCurrent ? 'code-caret rounded-[2px] bg-primary/15' : ''}`}
                      >
                        {char}
                      </span>
                    )
                  })}
                  {caretIndex === start + line.length && (
                    <span className="code-caret -ml-px">&nbsp;</span>
                  )}
                </span>
              </div>
            )
          })}
        </div>

        {/* Live stats */}
        <div className="grid shrink-0 grid-cols-2 divide-x divide-white/5 border-t border-white/10 bg-[#161b22] sm:grid-cols-4">
          <Stat label="WPM" value={wpm} />
          <Stat label="Accuracy" value={`${accuracy}%`} />
          <Stat label="Time" value={`${timer}s${Number.isFinite(eclipsedTime) ? ` / ${eclipsedTime}s` : ''}`} />
          <Stat label="Progress" value={`${percent}%`} />
        </div>
      </div>

      {/* Start hint */}
      {!isStarted && (
        <div className="absolute inset-0 z-10 grid place-items-center rounded-xl bg-[#0d1117]/70 px-6 backdrop-blur-[1.5px]">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <Keyboard size={22} className="text-primary" aria-hidden="true" />
            </div>
            <p className="text-xl font-semibold text-gray-100">Start typing to begin</p>
            <p className="mt-1 text-sm text-gray-400">Your timer starts with the first keystroke.</p>
            <div className="mt-5 flex items-center justify-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-gray-300">Esc</kbd>
                reset
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-gray-300">Tab</kbd>
                4 spaces
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
