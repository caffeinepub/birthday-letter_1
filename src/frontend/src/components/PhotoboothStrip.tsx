import { Camera, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

const SLOT_KEYS = ["slot-1", "slot-2", "slot-3", "slot-4"] as const;

const DEFAULT_PHOTOS: Record<string, string> = {
  "slot-1":
    "/assets/uploads/img_0218-019d2db9-4aaa-74ba-be0a-b4641889da89-1.jpg",
  "slot-2":
    "/assets/uploads/img_0085-019d2db9-5fa2-7332-a4a5-79aff01a726c-2.jpg",
  "slot-3":
    "/assets/uploads/img_5856-019d2db9-6164-73b1-ae53-948588de88b5-3.jpg",
  "slot-4":
    "/assets/uploads/img_7481_original-019d2db9-6202-720c-b8c0-c55e1ec1ec81-4.jpg",
};

export default function PhotoboothStrip() {
  const [photos, setPhotos] =
    useState<Record<string, string | null>>(DEFAULT_PHOTOS);
  const ref1 = useRef<HTMLInputElement>(null);
  const ref2 = useRef<HTMLInputElement>(null);
  const ref3 = useRef<HTMLInputElement>(null);
  const ref4 = useRef<HTMLInputElement>(null);
  const inputRefs: Record<string, React.RefObject<HTMLInputElement | null>> = {
    "slot-1": ref1,
    "slot-2": ref2,
    "slot-3": ref3,
    "slot-4": ref4,
  };

  const handleClick = (key: string) => {
    inputRefs[key].current?.click();
  };

  const handleFile = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setPhotos((prev) => ({ ...prev, [key]: result }));
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const dot = (
    <div
      style={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        background: "#e8bfca",
        opacity: 0.7,
      }}
    />
  );

  return (
    <section
      className="flex flex-col items-center py-24 px-4"
      data-ocid="photobooth.section"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{
          background: "linear-gradient(180deg, #f9e8ee 0%, #fdf3f0 100%)",
          border: "2.5px solid #e8bfca",
          borderRadius: 16,
          padding: "18px 14px",
          boxShadow:
            "0 8px 40px 0 rgba(210,140,160,0.18), 0 2px 8px rgba(180,100,120,0.10)",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: 230,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "0 4px",
          }}
        >
          {dot}
          {dot}
          {dot}
          {dot}
          {dot}
        </div>

        {SLOT_KEYS.map((key, i) => (
          <div key={key}>
            <input
              ref={inputRefs[key]}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => handleFile(key, e)}
              data-ocid={`photobooth.upload_button.${i + 1}`}
            />
            <motion.button
              onClick={() => handleClick(key)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              data-ocid={`photobooth.item.${i + 1}`}
              style={{
                width: "100%",
                height: 160,
                border: "1.5px solid #e0b4c0",
                borderRadius: 8,
                overflow: "hidden",
                background: photos[key]
                  ? "transparent"
                  : "rgba(255,240,245,0.8)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                padding: 0,
              }}
            >
              <AnimatePresence mode="wait">
                {photos[key] ? (
                  <motion.img
                    key="photo"
                    src={photos[key] as string}
                    alt={`frame ${i + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      color: "#d4849a",
                    }}
                  >
                    <Camera size={22} strokeWidth={1.5} />
                    <Plus size={14} strokeWidth={2} style={{ opacity: 0.7 }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        ))}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "0 4px",
          }}
        >
          {dot}
          {dot}
          {dot}
          {dot}
          {dot}
        </div>
      </motion.div>
    </section>
  );
}
