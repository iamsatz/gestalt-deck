'use client'

import { useEffect, useMemo, useState } from 'react'
import { INTERACTIVE } from './interactive'
import { QUIZZES } from './quizzes'
import { Mock } from './mocks'

function LockIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x={5} y={11} width={14} height={10} rx={2} stroke="currentColor" strokeWidth={2} />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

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

  const [demoIdx, setDemoIdx] = useState(0)
  const [broken, setBroken] = useState(false)
  const [practiceDone, setPracticeDone] = useState(false)

  const [questionsOpen, setQuestionsOpen] = useState(false)
  const [quizPhase, setQuizPhase] = useState<'quiz' | 'done'>('quiz')
  const [quizIdx, setQuizIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<boolean[]>(() => quizzes.map(() => false))

  const currentDemo = demos[demoIdx]
  const currentQuiz = quizzes[quizIdx]
  const chosen = picked === null || !currentQuiz ? null : currentQuiz.options[picked]
  const correctOption = currentQuiz?.options.find((o) => o.correct) ?? null

  useEffect(() => {
    if (quizPhase === 'done') onComplete?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizPhase])

  const restartPractice = () => {
    setDemoIdx(0)
    setBroken(false)
    setPracticeDone(false)
    setQuestionsOpen(false)
    setQuizPhase('quiz')
    setQuizIdx(0)
    setPicked(null)
    setScore(0)
    setAnswered(quizzes.map(() => false))
  }

  const nextDemo = () => {
    setBroken(false)
    if (demoIdx < demos.length - 1) {
      setDemoIdx((i) => i + 1)
    } else {
      setPracticeDone(true)
      setQuestionsOpen(true)
    }
  }
  const prevDemo = () => {
    setBroken(false)
    if (demoIdx > 0) setDemoIdx((i) => i - 1)
  }

  const restartQuiz = () => {
    setQuizPhase('quiz')
    setQuizIdx(0)
    setPicked(null)
    setScore(0)
    setAnswered(quizzes.map(() => false))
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
    else setQuizPhase('done')
  }

  const grade = useMemo(() => {
    const p = score / (quizzes.length || 1)
    if (p === 1) return 'Perfect eye.'
    if (p >= 0.8) return 'Sharp eye.'
    if (p >= 0.5) return 'Getting there.'
    return 'Run it again.'
  }, [score, quizzes.length])

  const practicePct = Math.round(((practiceDone ? demos.length : demoIdx) / demos.length) * 100)

  return (
    <div className="flex flex-col gap-4">
      {/* PRACTICE — always open */}
      <div className="rounded-xl border p-5" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="gd-eyebrow">Practice — {name}</p>
          <div className="flex items-center gap-3">
            <p className="text-[12px] font-semibold tabular-nums" style={{ color: 'var(--muted)' }}>
              {practiceDone ? 'Practice complete' : `${demoIdx + 1} / ${demos.length}`}
            </p>
            {demoIdx > 0 && (
              <button
                type="button"
                onClick={restartPractice}
                className="gd-focus text-[11px] font-semibold underline-offset-2 hover:underline"
                style={{ color: 'var(--muted)' }}
              >
                Start over
              </button>
            )}
          </div>
        </div>
        <div
          className="mt-3 h-2 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--wash-2)' }}
          role="progressbar"
          aria-valuenow={practicePct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Practice progress"
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${practicePct}%`, backgroundColor: 'var(--ochre)' }}
          />
        </div>

        {currentDemo && (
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
            {slug === 'common-fate' && (
              <p className="mt-1 text-[12px] leading-relaxed" style={{ color: 'var(--ochre)' }}>
                ⓘ Common fate is about shared motion — elements that move together group together.
                Highlight or selection alone is related UI state, not this principle. The abstract dots
                drift on their own; in the mock, the cue is the shared slide.
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                aria-live="polite"
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide"
                style={{
                  background: broken
                    ? 'color-mix(in srgb, var(--bad) 14%, var(--paper))'
                    : 'color-mix(in srgb, var(--good) 14%, var(--paper))',
                  color: broken ? 'var(--bad)' : 'var(--good)',
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: broken ? 'var(--bad)' : 'var(--good)' }}
                  aria-hidden
                />
                {broken ? 'Cue removed' : 'Cue applied'}
              </span>
              <p className="text-[12px] italic leading-relaxed" style={{ color: 'var(--muted)' }}>
                {broken
                  ? 'See how the grouping falls apart, on both sides? Tap "Put it back" to restore it.'
                  : 'Tap "Break it" to remove the grouping cue and watch what happens to your eye — on both sides.'}
              </p>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div
                className="flex flex-col rounded-lg border p-4"
                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--wash-2)' }}
              >
                <p className="gd-eyebrow mb-2">The abstract cue</p>
                <div className="flex flex-1 items-center justify-center">
                  <svg
                    viewBox="0 0 340 200"
                    className="w-full max-w-md"
                    role="img"
                    aria-label={`${slug} practice ${demoIdx + 1}: ${currentDemo.prompt}. ${broken ? 'Cue removed.' : 'Cue applied.'}`}
                    style={{ display: 'block' }}
                  >
                    {currentDemo.build(broken)}
                  </svg>
                </div>
              </div>
              <div
                className="flex flex-col rounded-lg border p-4"
                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--wash-2)' }}
              >
                <p className="gd-eyebrow mb-2">In a UI mock</p>
                <div className="flex flex-1 items-center justify-center">
                  <Mock
                    slug={slug}
                    demoIndex={demoIdx}
                    label={`${name} shown in a UI mock, ${broken ? 'grouping broken' : 'grouping intact'}`}
                    broken={broken}
                  />
                </div>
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
                  {demoIdx < demos.length - 1 ? 'Next' : 'Finish practice'}
                </button>
              </div>
            </div>
          </div>
        )}

        {practiceDone && (
          <div className="mt-4 flex items-center justify-between gap-2 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
            <p className="text-[12px]" style={{ color: 'var(--good)' }}>
              ✓ Practice complete — the questions below are unlocked.
            </p>
            <button
              type="button"
              onClick={restartPractice}
              className="gd-focus rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors"
              style={{ borderColor: 'var(--line)', color: 'var(--muted)', backgroundColor: 'var(--paper)' }}
            >
              Restart practice
            </button>
          </div>
        )}
      </div>

      {/* QUESTIONS — locked accordion until practice is done */}
      <div
        className="overflow-hidden rounded-xl border"
        style={{ borderColor: 'var(--line)', backgroundColor: 'var(--paper)', opacity: practiceDone ? 1 : 0.55 }}
      >
        <button
          type="button"
          disabled={!practiceDone}
          onClick={() => setQuestionsOpen((v) => !v)}
          aria-expanded={questionsOpen}
          aria-disabled={!practiceDone}
          className="gd-focus flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors disabled:cursor-not-allowed"
          style={{ color: 'var(--ink)' }}
        >
          <span className="flex items-center gap-2">
            {!practiceDone && <LockIcon />}
            <span>
              <span className="gd-eyebrow">{practiceDone ? 'Unlocked' : 'Locked'}</span>
              <span className="gd-display mt-1 block text-xl sm:text-2xl">
                Questions — {name}
              </span>
            </span>
          </span>
          {practiceDone && <ChevronIcon open={questionsOpen} />}
        </button>
        {!practiceDone && (
          <p className="px-5 pb-4 text-[12px]" style={{ color: 'var(--muted)' }}>
            Finish all {demos.length} practice steps above to unlock the questions.
          </p>
        )}
        {practiceDone && questionsOpen && (
          <div className="border-t px-5 py-6" style={{ borderColor: 'var(--line)' }}>
            {quizPhase === 'quiz' && currentQuiz && (
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ochre)' }}>
                    Question {quizIdx + 1} / {quizzes.length}
                  </p>
                  <p className="text-[12px] font-semibold tabular-nums" style={{ color: 'var(--muted)' }}>
                    Score {score}
                  </p>
                </div>
                {currentQuiz.visual && (
                  <div
                    className="mt-4 flex justify-center rounded-lg border p-4"
                    style={{ borderColor: 'var(--line)', backgroundColor: 'var(--wash-2)' }}
                  >
                    {currentQuiz.visual.kind === 'mock' ? (
                      <Mock
                        slug={currentQuiz.visual.slug}
                        demoIndex={currentQuiz.visual.demoIndex}
                        broken={currentQuiz.visual.broken ?? false}
                        label={`Visual for: ${currentQuiz.q}`}
                      />
                    ) : (
                      <svg
                        viewBox="0 0 340 200"
                        className="w-full max-w-md"
                        role="img"
                        aria-label={`Visual for: ${currentQuiz.q}`}
                        style={{ display: 'block' }}
                      >
                        {(INTERACTIVE[currentQuiz.visual.slug]?.[currentQuiz.visual.demoIndex]?.build(
                          currentQuiz.visual.broken ?? false,
                        )) ?? null}
                      </svg>
                    )}
                  </div>
                )}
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
                    <div className="mt-3 flex flex-col gap-2">
                      <p className="text-[12px] leading-relaxed" style={{ color: chosen.correct ? 'var(--good)' : 'var(--bad)' }}>
                        <span className="font-semibold">{chosen.correct ? 'Correct. ' : 'Not quite. '}</span>
                        {chosen.explain}
                      </p>
                      {!chosen.correct && correctOption && (
                        <p className="text-[12px] leading-relaxed" style={{ color: 'var(--good)' }}>
                          <span className="font-semibold">Why it's actually this one: </span>
                          {correctOption.explain}
                        </p>
                      )}
                    </div>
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

            {quizPhase === 'done' && (
              <div className="text-center">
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
                  onClick={restartQuiz}
                  className="gd-focus mt-5 rounded-full border px-5 py-2 text-[13px] font-semibold transition-colors"
                  style={{ borderColor: 'var(--ochre)', color: 'var(--ink)', backgroundColor: 'var(--wash-2)' }}
                >
                  Run it again
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
