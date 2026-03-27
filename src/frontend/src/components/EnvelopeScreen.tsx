import { useRef, useState } from "react";

interface Props {
  onOpened: () => void;
}

const SPARKLES = [
  { x: "12%", y: "20%", delay: "0s", size: 14 },
  { x: "85%", y: "15%", delay: "0.6s", size: 10 },
  { x: "8%", y: "70%", delay: "1.2s", size: 12 },
  { x: "90%", y: "65%", delay: "0.3s", size: 9 },
  { x: "50%", y: "8%", delay: "0.9s", size: 11 },
  { x: "22%", y: "82%", delay: "1.5s", size: 8 },
  { x: "75%", y: "78%", delay: "0.5s", size: 13 },
];

const SPARKLE_KEYS = ["sp0", "sp1", "sp2", "sp3", "sp4", "sp5", "sp6"];

export default function EnvelopeScreen({ onOpened }: Props) {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const letterRef = useRef<HTMLDivElement>(null);

  function handleClick() {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => {
      setPhase("open");
      setTimeout(onOpened, 400);
    }, 1800);
  }

  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden px-4"
      data-ocid="envelope.section"
    >
      <div className="page-glow" />

      {SPARKLES.map((s, i) => (
        <span
          key={SPARKLE_KEYS[i]}
          className="animate-sparkle absolute pointer-events-none select-none"
          style={{
            left: s.x,
            top: s.y,
            animationDelay: s.delay,
            fontSize: s.size,
          }}
        >
          ✦
        </span>
      ))}

      <p
        className="font-serif italic text-lg mb-12 tracking-widest animate-fade-in"
        style={{ color: "#c9a4b0", animationDelay: "0.2s" }}
      >
        something for you
      </p>

      {/* Envelope + Letter container — use a button for a11y */}
      <button
        type="button"
        className="relative flex flex-col items-center cursor-pointer select-none bg-transparent border-none p-0"
        style={{ width: 320, height: 240 }}
        onClick={handleClick}
        data-ocid="envelope.open_modal_button"
        aria-label="Open envelope"
      >
        {phase !== "closed" && (
          <div
            ref={letterRef}
            className="absolute bottom-8 left-1/2 z-10"
            style={{
              transform: "translateX(-50%)",
              width: 240,
              height: 160,
              animation:
                phase === "opening" || phase === "open"
                  ? "letter-slide-up 1s cubic-bezier(0.22, 1, 0.36, 1) 0.5s forwards"
                  : undefined,
            }}
          >
            <div
              className="w-full h-full rounded-lg flex items-center justify-center"
              style={{
                background: "#fbf7f1",
                border: "1px solid #d7c6b6",
                boxShadow: "0 4px 20px rgba(217,163,176,0.2)",
              }}
            >
              <span
                className="font-lora italic text-sm"
                style={{ color: "#c9a4b0" }}
              >
                for you 🤍
              </span>
            </div>
          </div>
        )}

        <div
          className="envelope-wrapper w-full h-full"
          style={{ position: "relative" }}
        >
          <svg
            viewBox="0 0 320 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              inset: 0,
            }}
          >
            <rect
              x="8"
              y="80"
              width="304"
              height="152"
              rx="10"
              ry="10"
              fill="#f5dde4"
              stroke="#d9a3b0"
              strokeWidth="1.5"
            />
            <line
              x1="8"
              y1="80"
              x2="160"
              y2="160"
              stroke="#d9a3b0"
              strokeWidth="1"
              opacity="0.5"
            />
            <line
              x1="312"
              y1="80"
              x2="160"
              y2="160"
              stroke="#d9a3b0"
              strokeWidth="1"
              opacity="0.5"
            />
            <line
              x1="8"
              y1="232"
              x2="160"
              y2="160"
              stroke="#d9a3b0"
              strokeWidth="1"
              opacity="0.4"
            />
            <line
              x1="312"
              y1="232"
              x2="160"
              y2="160"
              stroke="#d9a3b0"
              strokeWidth="1"
              opacity="0.4"
            />
            <g
              style={{
                transformOrigin: "160px 80px",
                animation:
                  phase === "opening" || phase === "open"
                    ? "envelope-flap-open 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards"
                    : undefined,
              }}
            >
              <path
                d="M8 80 L160 24 L312 80 Z"
                fill="#ecc5d0"
                stroke="#d9a3b0"
                strokeWidth="1.5"
              />
              <circle cx="160" cy="72" r="14" fill="#c9a46a" opacity="0.85" />
              <text
                x="160"
                y="77"
                textAnchor="middle"
                fontSize="12"
                fill="#fff"
                fontFamily="serif"
              >
                ✦
              </text>
            </g>
          </svg>
        </div>
      </button>

      <p
        className="mt-10 font-lora italic text-sm tracking-wide animate-fade-in"
        style={{
          color: "#c9a4b0",
          animationDelay: "0.8s",
          opacity: phase !== "closed" ? 0 : undefined,
          transition: "opacity 0.5s",
        }}
      >
        click to open
      </p>
    </section>
  );
}
