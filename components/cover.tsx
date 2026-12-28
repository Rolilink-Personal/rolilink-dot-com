import type { ThoughtItem } from "@/lib/latest-thoughts"

export function Cover({ type, image, title }: Pick<ThoughtItem, "type" | "image" | "title">) {
  return (
    <div className={"art cover-" + type} aria-hidden>
      {image ? (
        <img className="object" src={image} loading="lazy" alt="" />
      ) : (
        <svg
          viewBox="0 0 400 240"
          className="object"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {type === "post" ? (
            <>
              <g transform="rotate(-5 200 120)">
                <rect x="82" y="63" width="247" height="139" rx="13" fill="#8cb4ff" />
                <rect x="74" y="52" width="247" height="139" rx="13" fill="#0d224b" />
                <path d="M75 86h245" stroke="#334e7f" />
                {[92, 104, 116].map((x) => (
                  <circle key={x} cx={x} cy="69" r="3" fill="#7aabff" />
                ))}
                <text x="95" y="122" fontSize="15" fontFamily="monospace" fill="#87d9ff">
                  {title === "Hello, World" ? "$ echo 'Hello, World'" : "$ ls articles/"}
                </text>
                <text x="95" y="156" fontSize="21" fontFamily="monospace" fill="white">
                  {title === "Hello, World" ? "Hello, World" : "notes.mdx"}
                </text>
                <path d="M255 138v20" stroke="#95fbd4" strokeWidth="4" />
              </g>
              <path
                d="M52 75 31 64m30-2-9-21m16 9-1-10m278 86q2 19 19 20-16 4-19 21-2-16-17-21 17-3 17-20z"
                stroke="#1e59df"
                strokeWidth="4"
              />
            </>
          ) : type === "video" ? (
            <>
              <g stroke="#8ab6ff" strokeWidth="4">
                {Array.from({ length: 51 }, (_, i) => {
                  const h = 6 + Math.round(Math.sin(i * 0.29) ** 2 * Math.abs(Math.cos(i * 0.15)) * 67)
                  return <path key={i} d={`M${25 + i * 7} ${120 - h}v${h * 2}`} />
                })}
              </g>
              <circle cx="200" cy="120" r="67" fill="#fff" />
              <path d="m172 99-25 19 23 18m43-58-29 84m43-59 25 19-23 19" stroke="#1e59df" strokeWidth="9" />
              <path
                d="m260 58 17-22m-5 30 25-10m-17 23h17M107 180l21-9m-3 19 11-10"
                stroke="#fff"
                strokeWidth="4"
              />
            </>
          ) : (
            <>
              <g stroke="#3977fe" strokeWidth="1.4">
                {[2, 1, 0].map((n) => (
                  <g key={n} transform={`translate(0 ${n * 38})`}>
                    <path d="M200 26 313 84 200 140 87 84Z" fill={["#2463ec", "#113c91", "#102451"][n]} />
                    <path
                      d="M143 56l113 56m-84-71 113 56M114 70l113 56m29-70-113 56m84-71L114 97m171-27-113 56"
                      stroke="#a6dbff"
                      opacity=".5"
                    />
                  </g>
                ))}
              </g>
              <path d="M200 54q0 24 26 28-24 2-26 28-3-25-27-28 25-4 27-28Z" fill="white" />
              <path
                d="M67 87Q-8 188 197 145T340 51m15 17-17-18 23-4"
                stroke="#abdeff"
                strokeWidth="3"
                strokeDasharray="6 8"
              />
            </>
          )}
        </svg>
      )}
    </div>
  )
}
