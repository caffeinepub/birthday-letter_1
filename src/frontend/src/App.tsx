import { useRef, useState } from "react";
import CakeSection from "./components/CakeSection";
import EnvelopeScreen from "./components/EnvelopeScreen";
import LetterSection from "./components/LetterSection";
import PhotoboothStrip from "./components/PhotoboothStrip";

export default function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  function handleEnvelopeOpened() {
    setEnvelopeOpened(true);
    setTimeout(() => {
      letterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  }

  return (
    <div
      className="relative min-h-screen"
      style={{ position: "relative", zIndex: 0 }}
    >
      {/* Fixed background glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, #fdf6ee 0%, #fbe8df 30%, #f3d0d7 70%, #e8b8c5 100%)",
        }}
      />
      <div className="page-glow" />

      <main className="relative" style={{ zIndex: 1 }}>
        {/* Section 1 — Envelope */}
        <EnvelopeScreen onOpened={handleEnvelopeOpened} />

        {/* Sections revealed after opening */}
        <div
          ref={letterRef}
          style={{
            opacity: envelopeOpened ? 1 : 0,
            transform: envelopeOpened ? "translateY(0)" : "translateY(32px)",
            transition:
              "opacity 1s cubic-bezier(0.22, 1, 0.36, 1), transform 1s cubic-bezier(0.22, 1, 0.36, 1)",
            pointerEvents: envelopeOpened ? "auto" : "none",
          }}
        >
          {/* Section 2 — Letter */}
          <LetterSection />

          {/* Divider */}
          <div className="flex justify-center py-4">
            <div
              style={{
                height: 1,
                width: 120,
                background:
                  "linear-gradient(to right, transparent, #d9a3b0, transparent)",
              }}
            />
          </div>

          {/* Section 3 — Cake */}
          <CakeSection />

          {/* Divider */}
          <div className="flex justify-center py-4">
            <div
              style={{
                height: 1,
                width: 120,
                background:
                  "linear-gradient(to right, transparent, #c9a46a, transparent)",
              }}
            />
          </div>

          {/* Section 4 — Photobooth */}
          <PhotoboothStrip />

          {/* Footer */}
          <footer className="text-center py-10">
            <p
              className="font-lora italic text-xs"
              style={{ color: "#c9a4b0" }}
            >
              © {new Date().getFullYear()}. Built with{" "}
              <span style={{ color: "#d9a3b0" }}>♡</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
                style={{ color: "#c9a46a" }}
                data-ocid="footer.link"
              >
                caffeine.ai
              </a>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
