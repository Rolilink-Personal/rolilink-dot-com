"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Plus } from "lucide-react"
import { interests } from "@/lib/interests"

const notes = [
  {
    question: "Where do I start with AI-assisted development?",
    example:
      "I start with a bug I can reproduce. If pressing Enter runs a search twice, I ask one agent to trace the keystroke and another to write a failing test. I review both before choosing a fix.",
    drawing: (
      <>
        <path d="M31 16Q31 26 16 25T4 39m27-22v22m0-22q0 8 15 8t13 14" strokeDasharray="3 4" />
        <path d="M21 3 42 2l-1 14-21 1zM1 40l15-1v13L1 53zm23 0h15v13H24zm23 0 15-1v13l-15 1z" />
        <path d="m27 7 3 3-3 3m6-1h4M6 46h5m18 0h5m18 0h5" />
      </>
    ),
  },
  {
    question: "When should an AI assistant say “I don’t know”?",
    example:
      "I’d give a support assistant a store’s return policy and ask about the deadline in Spanish and English. Then I’d leave the deadline out and see if the assistant makes one up.",
    drawing: (
      <>
        <path d="m4 17 25-13 27 12-26 13zm0 10 26 13 26-13M4 38l26 13 26-14" />
        <path d="M53 1q0 7 8 7-8 0-8 8-1-8-8-8 7-1 8-7ZM23 17l6-3 7 3-7 4z" />
      </>
    ),
  },
  {
    question: "How do I check a fix?",
    example:
      "I want to see the same test fail before the change and pass afterward. For a bug in the interface, I also open the page and repeat the steps that triggered it.",
    drawing: (
      <>
        <path d="M41 8Q24 0 11 13C-5 31 13 57 35 49q19-6 15-26M42 46l14 9" />
        <path d="M16 26q5 1 11 10Q39 17 58 6M51 36l9 1m-6-7 6-2" />
      </>
    ),
  },
  {
    question: "What can I run on my own machine?",
    example:
      "I’ve run Qwen locally with Ollama. I’m curious how much time and memory a small model needs to write a test that catches a bug I’ve already fixed.",
    drawing: (
      <>
        <path d="M9 39 11 8Q31 6 53 8l1 31M9 39h45l7 10Q40 51 2 50zm16 6h11M6 54h51" />
        <path d="M24 22l9-5 8 5-9 5zm0 0v9l8 5 9-5v-9m-9 5v8M56 11l5-4m-5 9h6M5 7 2 3" />
      </>
    ),
  },
]

export function Interests() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="wrap interests" aria-labelledby="interests-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="interests-title">How I work with AI</h2>
        <Link href="/panama" className="text-link" lang="es">
          Servicios de IA en Panamá <ArrowRight />
        </Link>
      </div>
      <div className="subjects">
        {interests.map((name, i) => (
          <button
            key={name}
            aria-expanded={open === i}
            aria-controls="field-note"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <svg
              aria-hidden
              viewBox="0 0 64 58"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {notes[i].drawing}
            </svg>
            {name}
            <Plus aria-hidden size={17} />
          </button>
        ))}
      </div>
      <div hidden={open === null} id="field-note">
        {open !== null && (
          <div className="reveal" key={open}>
            <h3>{notes[open].question}</h3>
            <p>{notes[open].example}</p>
          </div>
        )}
      </div>
    </section>
  )
}
