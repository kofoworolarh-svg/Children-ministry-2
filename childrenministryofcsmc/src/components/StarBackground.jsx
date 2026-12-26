import { useEffect, useState } from "react";
import {
  Sun,
  Rainbow,
  Music,
  Heart,
  BookOpen,
  Cloud,
  Sparkles,
  Smile,
} from "lucide-react";

const FLOATING_ICONS = [
  { id: 1, top: "9%", left: "4%", size: 42, color: "#F59E0B", bg: "#FEF08A", speed: 0.14, Icon: Sun },
  { id: 2, top: "18%", left: "89%", size: 46, color: "#2563EB", bg: "#BFDBFE", speed: -0.11, Icon: Rainbow },
  { id: 3, top: "36%", left: "6%", size: 36, color: "#059669", bg: "#A7F3D0", speed: 0.18, Icon: Music },
  { id: 4, top: "48%", left: "91%", size: 40, color: "#E11D48", bg: "#FECDD3", speed: 0.13, Icon: Heart },
  { id: 5, top: "66%", left: "5%", size: 40, color: "#7C3AED", bg: "#DDD6FE", speed: -0.15, Icon: BookOpen },
  { id: 6, top: "76%", left: "88%", size: 44, color: "#0284C7", bg: "#BAE6FD", speed: 0.16, Icon: Cloud },
  { id: 7, top: "86%", left: "14%", size: 38, color: "#EA580C", bg: "#FED7AA", speed: -0.12, Icon: Sparkles },
  { id: 8, top: "28%", left: "84%", size: 38, color: "#DB2777", bg: "#FBCFE8", speed: 0.15, Icon: Smile },
];

export default function StarBackground() {
  const [scrollY, setScrollY] = useState(0);
  const [poppedId, setPoppedId] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handlePop = (id) => {
    setPoppedId(id);
    setTimeout(() => setPoppedId(null), 450);
  };

  return (
    <div className="star-bg-layer" aria-hidden="true">
      {FLOATING_ICONS.map(({ id, top, left, size, color, bg, speed, Icon }) => {
        const yOffset = scrollY * speed;
        const spin = scrollY * (speed * 0.55);
        const isPopped = poppedId === id;

        return (
          <button
            key={id}
            type="button"
            className={`floating-sticker ${isPopped ? "is-popped" : ""}`}
            onClick={() => handlePop(id)}
            style={{
              top,
              left,
              backgroundColor: bg,
              color,
              borderColor: color,
              transform: `translate3d(0, ${yOffset}px, 0) rotate(${spin}deg) scale(${
                isPopped ? 1.45 : 1
              })`,
            }}
          >
            <Icon size={size * 0.62} strokeWidth={2.6} />
          </button>
        );
      })}
    </div>
  );
}
