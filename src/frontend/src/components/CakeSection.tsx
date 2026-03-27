import { useState } from "react";

export default function CakeSection() {
  const [wished, setWished] = useState(false);

  return (
    <section
      className="flex flex-col items-center justify-center py-24 px-4"
      data-ocid="cake.section"
    >
      <button
        type="button"
        className="relative cursor-pointer group bg-transparent border-none p-0"
        onClick={() => setWished(true)}
        data-ocid="cake.primary_button"
        aria-label="Make a wish"
      >
        <img
          src="/assets/uploads/cake-019d2dad-4e70-761a-9523-6e64e8b2bd0f-1.png"
          alt="A soft watercolor birthday cake"
          className="w-56 md:w-64 object-contain drop-shadow-lg transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full blur-2xl"
          style={{
            width: 160,
            height: 32,
            background: "rgba(217,163,176,0.35)",
          }}
        />
      </button>

      <div className="mt-10 text-center" style={{ minHeight: 80 }}>
        {!wished ? (
          <p
            className="font-serif italic animate-fade-in-up"
            style={{
              fontSize: "1.6rem",
              color: "#b58a9a",
              letterSpacing: "0.04em",
            }}
          >
            make a wish
          </p>
        ) : (
          <p
            className="font-serif italic animate-wish"
            style={{
              fontSize: "1.35rem",
              color: "#c9a46a",
              letterSpacing: "0.02em",
            }}
            data-ocid="cake.success_state"
          >
            i hope it all comes true ✨
          </p>
        )}
      </div>

      {!wished && (
        <p
          className="mt-3 font-lora text-xs tracking-widest uppercase animate-fade-in"
          style={{ color: "#d9a3b0", animationDelay: "0.4s" }}
        >
          click the cake
        </p>
      )}
    </section>
  );
}
