// A small pen-and-ink drawing for the top of each notebook page.
export function DeskSketch() {
  return (
    <svg className="desk-sketch" viewBox="0 0 170 84" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 74q76 3 157-1M17 79h25m83-1h19" opacity=".4" />
        <path fill="#dceaff" d="M18 61h68v13H18q-10-7 0-13Z" />
        <path fill="white" d="M86 63H24q-7 4 0 9h62q-3-4 0-9Z" />
        <path d="M27 67h47m-20 3h16" opacity=".5" />
        <path fill="#abcaff" d="m20 49 55-4q8 4 2 12l-56 4Z" />
        <path fill="white" d="m20 51 49-4q5 3 1 8l-49 4q2-4-1-8Z" />
        <path fill="currentColor" d="m34 55 6-.5 1 10-4-3-3 3Z" />
        <path d="M81 47q-13-5-11 5 1 8 13 9m-2-10q-10-4 1 6" />
        <path fill="#edf5ff" d="M79 41q1 32 9 32h18q8-3 8-32Z" />
        <ellipse cx="96.5" cy="41" rx="17.5" ry="4" fill="white" />
        <path fill="currentColor" d="M83 43q14-5 27 0-15 4-27 0Z" />
        <path d="m91 54-5 4 5 3m10-7 5 4-5 3m-7 3 4-12M92 32c6-7-9-9-1-18m10 17c7-8-10-12 0-23" />
        <path d="M139 56q-4-23 7-38m-8 30-10-15m11 13 12-12" />
        <path
          fill="#bdd6ff"
          d="M139 37q-18-8-16-23 16 5 16 23Zm4-8q1-18 13-23-1 17-13 23Zm-10 13q-13-2-16-12 12 1 16 12Zm10 0q2-14 17-16-3 12-17 16Z"
        />
        <path fill="#deebff" d="M125 49h27l-4 23q-8 3-19 0Z" />
        <path d="M126 54h25m-21 4 2 11m3-11 1 8M53 23v10m-5-5h10m-23 9v5m-3-3h6" />
      </g>
    </svg>
  )
}
