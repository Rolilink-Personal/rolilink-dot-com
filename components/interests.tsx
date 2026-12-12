"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { interests } from "@/lib/interests"

const notes = [
  {
    question: "What can I hand off to an agent?",
    example:
      "For a bug fix, I like to split the work. One agent can trace the failure while another looks for a way to reproduce it. I use both findings to decide what to change.",
    drawing: (
      <>
        <path d="M31 16Q31 26 16 25T4 39m27-22v22m0-22q0 8 15 8t13 14" strokeDasharray="3 4" />
        <path d="M21 3 42 2l-1 14-21 1zM1 40l15-1v13L1 53zm23 0h15v13H24zm23 0 15-1v13l-15 1z" />
        <path d="m27 7 3 3-3 3m6-1h4M6 46h5m18 0h5m18 0h5" />
      </>
    ),
  },
  {
    question: "What does the model need to know?",
    example:
      "A small example can say more than a long prompt. I’m interested in how the right context, a few well-defined tools, and examples of good results change what a model can do.",
    drawing: (
      <>
        <path d="m4 17 25-13 27 12-26 13zm0 10 26 13 26-13M4 38l26 13 26-14" />
        <path d="M53 1q0 7 8 7-8 0-8 8-1-8-8-8 7-1 8-7ZM23 17l6-3 7 3-7 4z" />
      </>
    ),
  },
  {
    question: "How do I know a fix works?",
    example:
      "I want to see the test fail on the original code and pass after the change. For a UI fix, I also open the page and try the exact interaction that broke.",
    drawing: (
      <>
        <path d="M41 8Q24 0 11 13C-5 31 13 57 35 49q19-6 15-26M42 46l14 9" />
        <path d="M16 26q5 1 11 10Q39 17 58 6M51 36l9 1m-6-7 6-2" />
      </>
    ),
  },
  {
    question: "What can I run on my own hardware?",
    example:
      "I drafted my first post with Qwen running locally through Ollama. I’m curious where small models can handle everyday coding tasks, and how much memory and time they need.",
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
      <h2 id="interests-title">What I’m exploring</h2>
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
