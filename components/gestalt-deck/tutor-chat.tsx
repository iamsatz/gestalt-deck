'use client'

import { useEffect, useRef, useState } from 'react'
import { answerLocally } from '@/lib/local-tutor'

const SUGGESTIONS = [
  'What does "the whole is other than the sum of its parts" mean?',
  'Explain Common Region vs. Proximity with a UI example.',
  'Who founded Gestalt psychology and when?',
  'How do I use Figure/Ground to make a modal feel focused?',
]

type Message = { id: string; role: 'user' | 'assistant'; text: string }

export function TutorChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const idRef = useRef(0)
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const nextId = () => String(++idRef.current)

  useEffect(() => {
    return () => {
      if (replyTimer.current) clearTimeout(replyTimer.current)
    }
  }, [])

  function submit(text: string) {
    const trimmed = text.trim()
    if (!trimmed || thinking) return

    setMessages((prev) => [...prev, { id: nextId(), role: 'user', text: trimmed }])
    setInput('')
    setThinking(true)

    // Small artificial delay so the reply doesn't feel like it's just appearing —
    // there's no network round trip here, this is answered entirely on-device.
    if (replyTimer.current) clearTimeout(replyTimer.current)
    replyTimer.current = setTimeout(() => {
      const answer = answerLocally(trimmed)
      setMessages((prev) => [...prev, { id: nextId(), role: 'assistant', text: answer }])
      setThinking(false)
      replyTimer.current = null
    }, 350)
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{ borderColor: 'var(--line)', background: 'var(--paper)' }}
    >
      {/* transcript */}
      <div
        className="flex max-h-[460px] min-h-[280px] flex-col gap-4 overflow-y-auto p-5"
        aria-live="polite"
        aria-label="Conversation with the Gestalt tutor"
      >
        {messages.length === 0 && (
          <div className="m-auto max-w-md text-center">
            <p className="gd-display text-2xl" style={{ color: 'var(--ink)' }}>
              Ask the Gestalt tutor
            </p>
            <p className="mt-2 text-[15px] leading-relaxed" style={{ color: 'var(--muted)' }}>
              Ask anything about the nine principles, their history, or how to use them.
              Answered instantly from a local knowledge base — no server round trip.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => submit(s)}
                  className="gd-focus rounded-full border px-3 py-1.5 text-left text-[12px] leading-snug transition-colors"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => {
          const isUser = m.role === 'user'
          return (
            <div key={m.id} className={isUser ? 'flex justify-end' : 'flex justify-start'}>
              <div
                className="max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed"
                style={
                  isUser
                    ? { background: 'var(--ink)', color: 'var(--paper)' }
                    : { background: 'var(--wash)', color: 'var(--ink)', border: '1px solid var(--line)' }
                }
              >
                <p
                  className="gd-eyebrow mb-1"
                  style={{ color: isUser ? 'var(--ochre-soft)' : 'var(--ochre)' }}
                >
                  {isUser ? 'You' : 'Gestalt tutor'}
                </p>
                <span className="whitespace-pre-wrap">{m.text}</span>
              </div>
            </div>
          )
        })}

        {thinking && (
          <div className="flex justify-start">
            <div
              className="rounded-2xl px-4 py-3 text-[15px]"
              style={{ background: 'var(--wash)', color: 'var(--muted)', border: '1px solid var(--line)' }}
            >
              <span className="inline-flex gap-1" aria-label="Thinking">
                <Dot /> <Dot delay="150ms" /> <Dot delay="300ms" />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit(input)
        }}
        className="border-t p-3"
        style={{ borderColor: 'var(--line)' }}
      >
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === 'Enter' &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing &&
                (e as unknown as { keyCode: number }).keyCode !== 229
              ) {
                e.preventDefault()
                submit(input)
              }
            }}
            rows={1}
            placeholder="Ask about a principle…"
            className="gd-focus max-h-32 min-h-11 flex-1 resize-none rounded-xl border px-3 py-2.5 text-[15px] outline-none"
            style={{ borderColor: 'var(--line)', background: 'var(--wash)', color: 'var(--ink)' }}
          />

          <button
            type="submit"
            disabled={!input.trim() || thinking}
            className="gd-focus h-11 shrink-0 rounded-xl px-4 text-[14px] font-semibold disabled:opacity-40"
            style={{ background: 'var(--ochre)', color: 'var(--paper)' }}
          >
            Send
          </button>
        </div>
      </form>
    </div>
  )
}

function Dot({ delay = '0ms' }: { delay?: string }) {
  return (
    <span
      className="inline-block h-2 w-2 rounded-full"
      style={{ background: 'currentColor', animation: 'gd-wave 900ms ease-in-out infinite', animationDelay: delay }}
    />
  )
}
