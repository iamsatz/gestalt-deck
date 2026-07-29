'use client'

import { useEffect, useMemo, useState } from 'react'
import { INTERACTIVE } from './interactive'
import { QUIZZES } from './quizzes'
import { Mock } from './mocks'

type Phase = 'demo' | 'quiz' | 'done'

export function GuidedSession({
  slug,
  name,
  onComplete,
}: {
  slug: string
  name: string
  onComplete?: () => void
}) {
  const demos = INTERACTIVE[slug] ?? []
  const quizzes = QUIZZES[slug] ?? []
  const totalSteps = demos.length + quizzes.length

  const [phase, setPhase] = useState<Phase>('demo')
  const [demoIdx, setDemoIdx] = useState(0)
  const [quizIdx, setQuizIdx] = useState(0)
  const [broken, setBroken] = useState(false)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<boolean[]>(() => quizzes.map(() => false))

  const completed = phase === 'demo' ? demoIdx : phase === 'quiz' ? demos.length + quizIdx : totalSteps
  const pct = Math.round((completed / totalSteps) * 100)

  const currentDemo = demos[demoIdx]
  const currentQuiz = quizzes[quizIdx]
  const chosen = picked === null || !currentQuiz ? null : currentQuiz.options[picked]

  useEffect(() => {
    if (phase === 'done') onComplete?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const reset = () => {
    setPhase('demo')
    setDemoIdx(0)
    setQuizIdx(0)
    setBroken(false)
    setPicked(null)
    setScore(0)
    setAnswered(quizzes.map(() => false))
  }

  const nextDemo = () => {
    setBroken(false)
    if (demoIdx < demos.length - 1) setDemoIdx((i) => i + 1)
    else setPhase('quiz')
  }
  const prevDemo = () => {
    setBroken(false)
    if (demoIdx > 0) setDemoIdx((i) => i - 1)
  }

  const pick = (i: number) => {
    if (picked !== null) return // lock after first answer
    setPicked(i)
    if (currentQuiz.options[i].correct && !answered[quizIdx]) {
      setScore((s) => s + 1)
      setAnswered((a) => a.map((v, k) => (k === quizIdx ? true : v)))
    }
  }
  const nextQuiz = () => {
    setPicked(null)
    if (quizIdx < quizzes.length - 1) setQuizIdx((i) => i + 1)
    else setPhase('done')
  }

  const grade = useMemo(() => {
    const p = score / (quizzes.length || 1)
    if (p === 1) return 'Perfect eye.'
    if (p >= 0.8) return 'Sharp eye.'
    if (p >= 0.5) return 'Getting there.'
    return 'Run it again.'
  }, [score, quizzes.length])

  return (
    <div className="rounded-xl border p-5" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}>
      {/* header + progress */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="gd-eyebrow">Guided practice — {name}</p>
        <p className="text-[12px] font-semibold tabular-nums" style={{ color: 'var(--muted)' }}>
          {phase === 'done' ? 'Complete' : `Step ${completed + 1} of ${totalSteps}`}
        </p>
      </div>
      <div
        className="mt-3 h-2 w-full overflow-hidden rounded-full"
        style={{ backgroundColor: 'var(--wash-2)' }}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Session progress"
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: 'var(--ochre)' }}
        />
      </div>

      {/* DEMO phase */}
      {phase === 'demo' && currentDemo && (
        <div className="mt-5">
          <p className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ochre)' }}>
            Practice {demoIdx + 1} / {demos.length} · {name}
          </p>
          <p className="mt-1 text-[16px] font-semibold" style={{ color: 'var(--ink)' }}>
            {currentDemo.prompt}
          </p>
          <p className="mt-2 text-[14px] leading-relaxed" style={{ color: 'var(--ink)' }}>
            {currentDemo.learn}
          </p>
          <p className="mt-2 text-[12px] italic leading-relaxed" style={{ color: 'var(--muted)' }}>
            {broken
              ? 'The cue is off now — see how the grouping falls apart? Tap “Put it back” to restore it.'
              : 'Tap “Break it” to remove the grouping cue and watch what happens to your eye.'}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div
              className="flex flex-col items-center justify-center rounded-lg border p-4"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--wash)' }}
            >
              <p className="gd-eyebrow mb-2 self-start">The abstract cue</p>
              <svg
                viewBox="0 0 340 160"
                className="w-full max-w-md"
                role="img"
                aria-label={`${slug} practice ${demoIdx + 1}: ${currentDemo.prompt}. ${broken ? 'Cue removed.' : 'Cue applied.'}`}
                style={{ display: 'block' }}
              >
                {currentDemo.build(broken)}
              </svg>
            </div>
            <div
              className="flex flex-col items-center justify-center rounded-lg border p-4"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--wash)' }}
            >
              <p className="gd-eyebrow mb-2 self-start">In a real screen</p>
              <Mock slug={slug} label={`${name} shown in a real interface, ${broken ? 'grouping broken' : 'grouping intact'}`} broken={broken} />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setBroken((v) => !v)}
              aria-pressed={broken}
              className="gd-focus inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors"
              style={{
                borderColor: broken ? 'var(--line)' : 'var(--ochre)',
                backgroundColor: broken ? 'var(--paper)' : 'var(--wash-2)',
                color: 'var(--ink)',
              }}
            >
              <span
                aria-hidden
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: broken ? 'var(--muted)' : 'var(--ochre)' }}
              />
              {broken ? 'Put it back' : 'Break it'}
            </button>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={prevDemo}
                disabled={demoIdx === 0}
                className="gd-focus rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors disabled:opacity-40"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)', backgroundColor: 'var(--paper)' }}
              >
                Back
              </button>
              <button
                type="button"
                onClick={nextDemo}
                className="gd-focus rounded-full px-4 py-2 text-[13px] font-semibold transition-colors"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--paper)' }}
              >
                {demoIdx < demos.length - 1 ? 'Next' : 'Start the quiz'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QUIZ phase */}
      {phase === 'quiz' && currentQuiz && (
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ochre)' }}>
              Question {quizIdx + 1} / {quizzes.length}
            </p>
            <p className="text-[12px] font-semibold tabular-nums" style={{ color: 'var(--muted)' }}>
              Score {score}
            </p>
          </div>
          <p className="mt-2 text-[15px] font-semibold leading-relaxed" style={{ color: 'var(--ink)' }}>
            {currentQuiz.q}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {currentQuiz.options.map((o, i) => {
              const isPicked = picked === i
              const revealed = picked !== null
              let bg = 'var(--paper)'
              let border = 'var(--line)'
              let color = 'var(--ink)'
              if (revealed && o.correct) {
                bg = 'color-mix(in srgb, var(--good) 12%, var(--paper))'
                border = 'var(--good)'
                color = 'var(--good)'
              } else if (isPicked && !o.correct) {
                bg = 'color-mix(in srgb, var(--bad) 12%, var(--paper))'
                border = 'var(--bad)'
                color = 'var(--bad)'
              }
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={isPicked}
                  disabled={revealed}
                  className="gd-focus rounded-lg border px-3 py-2 text-left text-[13px] font-medium transition-colors"
                  style={{ backgroundColor: bg, borderColor: border, color }}
                >
                  {o.label}
                </button>
              )
            })}
          </div>
          <div aria-live="polite" className="min-h-[2rem]">
            {chosen && (
              <p
                className="mt-3 text-[12px] leading-relaxed"
                style={{ color: chosen.correct ? 'var(--good)' : 'var(--bad)' }}
              >
                <span className="font-semibold">{chosen.correct ? 'Correct. ' : 'Not quite. '}</span>
                {chosen.explain}
              </p>
            )}
          </div>
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={nextQuiz}
              disabled={picked === null}
              className="gd-focus rounded-full px-4 py-2 text-[13px] font-semibold transition-colors disabled:opacity-40"
              style={{ backgroundColor: 'var(--ink)', color: 'var(--paper)' }}
            >
              {quizIdx < quizzes.length - 1 ? 'Next question' : 'See your score'}
            </button>
          </div>
        </div>
      )}

      {/* DONE phase */}
      {phase === 'done' && (
        <div className="mt-6 text-center">
          <p className="gd-eyebrow">You scored</p>
          <p className="gd-display mt-2 text-6xl" style={{ color: 'var(--ochre)' }}>
            {score}
            <span style={{ color: 'var(--muted)' }}>/{quizzes.length}</span>
          </p>
          <p className="gd-display mt-1 text-2xl" style={{ color: 'var(--ink)' }}>
            {grade}
          </p>
          <button
            type="button"
            onClick={reset}
            className="gd-focus mt-5 rounded-full border px-5 py-2 text-[13px] font-semibold transition-colors"
            style={{ borderColor: 'var(--ochre)', color: 'var(--ink)', backgroundColor: 'var(--wash-2)' }}
          >
            Run it again
          </button>
        </div>
      )}
    </div>
  )
}
