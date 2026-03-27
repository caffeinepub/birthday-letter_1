import { useEffect, useRef } from "react";

const PARAGRAPHS = [
  "Dear Bruno,",
  "We've been friends for over a decade now, and I couldn't be more grateful to have such an amazing friend like you.",
  "I don't think I say this enough,\nBut I love you a lot, I love your energy\nThe way you are always so happy, like a sunshine baby\nI can't process how you are already 21 and not the 5th-grade Bruno who would just run around like a monkey, but I'm really, really grateful for you.",
  "You've been a constant in my life, and that's something I'll never take for granted.\nWatching you grow into who you are today has been one of my favorite things.",
  "You're stronger than you think, so much more special than you realize, and you deserve everything good that's coming your way.",
  "21 looks so good on you.",
  "I hope this year gives you everything you've been quietly wishing for.\nAnd no matter where life takes us, just know I'll always be in your corner.",
  "always.",
  "happy birthday 🤍",
];

const PARA_KEYS = PARAGRAPHS.map((_, i) => `para-${i}`);

export default function LetterSection() {
  const paraRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    for (let i = 0; i < paraRefs.current.length; i++) {
      const el = paraRefs.current[i];
      if (!el) continue;
      const idx = i;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => el.classList.add("visible"), idx * 180);
            obs.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      obs.observe(el);
      observers.push(obs);
    }

    return () => {
      for (const o of observers) o.disconnect();
    };
  }, []);

  return (
    <section
      id="letter"
      className="relative flex justify-center px-4 py-24"
      data-ocid="letter.section"
    >
      <div
        className="relative w-full max-w-xl rounded-2xl px-10 py-14 md:px-16 md:py-20"
        style={{
          background: "#fbf7f1",
          border: "1px solid #d7c6b6",
          boxShadow:
            "0 8px 48px rgba(217, 163, 176, 0.2), 0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <span
          className="absolute top-4 left-5 font-serif italic select-none"
          style={{ color: "#d9a3b0", fontSize: 22, opacity: 0.5 }}
        >
          ✦
        </span>
        <span
          className="absolute top-4 right-5 font-serif italic select-none"
          style={{ color: "#c9a46a", fontSize: 16, opacity: 0.5 }}
        >
          ✦
        </span>
        <span
          className="absolute bottom-5 right-6 font-serif italic select-none"
          style={{ color: "#d9a3b0", fontSize: 18, opacity: 0.4 }}
        >
          ✦
        </span>

        <div className="space-y-7">
          {PARAGRAPHS.map((para, i) => {
            const isOpening = i === 0;
            const isClosing = i === PARAGRAPHS.length - 1;
            const isAlways = i === PARAGRAPHS.length - 2;
            return (
              <p
                key={PARA_KEYS[i]}
                ref={(el) => {
                  paraRefs.current[i] = el;
                }}
                className="letter-para font-lora leading-relaxed whitespace-pre-line"
                style={{
                  fontSize: isOpening
                    ? "1.3rem"
                    : isClosing || isAlways
                      ? "1.1rem"
                      : "1rem",
                  fontStyle:
                    isOpening || isClosing || isAlways ? "italic" : "normal",
                  fontWeight: isOpening ? 600 : 400,
                  color: isClosing || isAlways ? "#d9a3b0" : "#2b2b2b",
                  letterSpacing: isOpening ? "0.01em" : undefined,
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                {para}
              </p>
            );
          })}
        </div>

        <div
          className="mt-12 mx-auto"
          style={{
            height: 1,
            width: 80,
            background:
              "linear-gradient(to right, transparent, #d9a3b0, transparent)",
          }}
        />
      </div>
    </section>
  );
}
