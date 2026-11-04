import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import CodeTypingTest from '../components/CodeTypingTest'
import { SEO } from '../components/SEO'
import { CODE_LANGUAGES, CODE_PROBLEMS, type CodeLanguage } from '../lib/codeSamples'

export const Route = createFileRoute('/code')({
  component: () => (
    <>
      <SEO
        title="Code Practice"
        description="Practice typing data structures and algorithms in JavaScript, Python and C++. Improve your coding speed and accuracy with real interview snippets."
        keywords={['code typing', 'programming practice', 'code snippets', 'coding speed', 'dsa practice']}
      />
      <RouteComponent />
    </>
  ),
})

const DIFFICULTY_STYLES = {
  Easy: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400',
  Medium: 'border-amber-500/30 bg-amber-500/15 text-amber-400',
  Hard: 'border-red-500/30 bg-red-500/15 text-red-400',
}

function RouteComponent() {
  const [problemId, setProblemId] = useState(CODE_PROBLEMS[0].id)
  const [language, setLanguage] = useState<CodeLanguage>('javascript')

  const problem = CODE_PROBLEMS.find((entry) => entry.id === problemId) ?? CODE_PROBLEMS[0]

  return (
    <main className="flex h-[calc(100dvh-65px)] flex-col gap-3 overflow-hidden px-4 py-3 sm:px-8 sm:py-4">
      <h1 className="sr-only">Code practice</h1>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <select
          value={problemId}
          onChange={(event) => setProblemId(event.target.value)}
          aria-label="DSA problem"
          className="rounded-lg border hm-border hm-surface-2 hm-text px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {CODE_PROBLEMS.map((entry) => (
            <option key={entry.id} value={entry.id}>{entry.title}</option>
          ))}
        </select>

        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${DIFFICULTY_STYLES[problem.difficulty]}`}>
          {problem.difficulty}
        </span>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Language" className="flex items-center gap-1 rounded-lg border hm-border hm-surface p-0.5">
            {CODE_LANGUAGES.map((entry) => {
              const isSelected = language === entry.id
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setLanguage(entry.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected ? 'bg-primary text-white' : 'hm-text-muted hover:hm-surface-2 hover:hm-text'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: entry.color }}
                    aria-hidden="true"
                  />
                  {entry.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1">
        <CodeTypingTest
          key={`${problem.id}-${language}`}
          text={problem.snippets[language]}
          language={language}
        />
      </div>
    </main>
  )
}
