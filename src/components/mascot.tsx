import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export type MascotMood = "sleepy" | "awake" | "happy" | "party";

const INK = "#2B2A33";
const LEAF_LINE = "#2F8F65";
const BODY = "#C8EED9";

// Lá cây: rủ xuống khi ngủ, vươn cao khi ăn mừng.
const LEAVES = {
  sleepy: {
    stem: "M60 36V24",
    left: "M60 26C53 17 42 15 34 20C37 28 47 31 60 26Z",
    right: "M60 24C66 15 77 13 86 17C83 26 73 29 60 24Z",
  },
  normal: {
    stem: "M60 36V22",
    left: "M60 24C54 12 42 9 33 13C35 23 46 29 60 24Z",
    right: "M60 22C66 9 79 6 89 10C87 21 75 27 60 22Z",
  },
  party: {
    stem: "M60 36V20",
    left: "M60 22C55 9 44 5 34 8C35 19 46 26 60 22Z",
    right: "M60 20C66 6 79 3 90 6C88 18 75 25 60 20Z",
  },
};

type MascotProps = {
  mood?: MascotMood;
  size?: number;
  /** Ẩn khỏi trình đọc màn hình khi bên cạnh đã có chữ mô tả. */
  decorative?: boolean;
  className?: string;
};

/** Bé Nhịp: mầm cây tròn, đổi biểu cảm theo tiến độ hôm nay. */
export function Mascot({ mood = "happy", size = 120, decorative = false, className }: MascotProps) {
  const t = useTranslations("mascot");
  const leaves = LEAVES[mood === "sleepy" ? "sleepy" : mood === "party" ? "party" : "normal"];
  const a11y = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": t(mood) } as const);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={cn("shrink-0", className)}
      {...a11y}
    >
      <ellipse cx="60" cy="113" rx={mood === "party" ? 24 : 28} ry="4.5" fill={INK} opacity={0.1} />
      {mood === "party" && (
        <>
          <path d="M28 70 13 52M92 70l15-18" stroke={LEAF_LINE} strokeWidth={4} strokeLinecap="round" />
          <circle cx="12" cy="50" r="5" fill={BODY} stroke={LEAF_LINE} strokeWidth={2.5} />
          <circle cx="108" cy="50" r="5" fill={BODY} stroke={LEAF_LINE} strokeWidth={2.5} />
        </>
      )}
      <path d={leaves.stem} stroke={LEAF_LINE} strokeWidth={3.5} strokeLinecap="round" />
      <path d={leaves.left} fill="#7ED3A8" stroke={LEAF_LINE} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={leaves.right} fill="#A6E3C3" stroke={LEAF_LINE} strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx="60" cy="73" r="38" fill={BODY} stroke={LEAF_LINE} strokeWidth={3} />
      <path
        d="M37 60a26 26 0 0 1 13-15"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.8}
      />
      <Face mood={mood} />
    </svg>
  );
}

function Face({ mood }: { mood: MascotMood }) {
  const line = { fill: "none", stroke: INK, strokeWidth: 3, strokeLinecap: "round" } as const;

  switch (mood) {
    case "sleepy":
      return (
        <>
          <Cheeks color="#FFB4A2" rx={7} ry={4.5} />
          <path d="M41 71q6 5 12 0M67 71q6 5 12 0" {...line} />
          <ellipse cx="60" cy="88" rx="3.5" ry="4" fill={INK} />
          <path
            d="M90 34h8l-8 9h8M102 20h6l-6 7h6"
            fill="none"
            stroke="#7A7486"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case "awake":
      return (
        <>
          <Cheeks color="#FFB4A2" rx={7} ry={4.5} />
          <circle cx="47" cy="71" r="4.8" fill={INK} />
          <circle cx="73" cy="71" r="4.8" fill={INK} />
          <circle cx="48.6" cy="69.4" r="1.6" fill="#FFFFFF" />
          <circle cx="74.6" cy="69.4" r="1.6" fill="#FFFFFF" />
          <path d="M53 85q7 6 14 0" {...line} />
        </>
      );
    case "happy":
      return (
        <>
          <Cheeks color="#FF9F8A" rx={8} ry={5} />
          <path d="M41 73q6-7 12 0M67 73q6-7 12 0" {...line} strokeWidth={3.2} />
          <path d="M51 83h18q-1 11-9 11t-9-11z" fill={INK} />
          <path d="M55 90.5q5-4 10 0q-2 3.5-5 3.5t-5-3.5z" fill="#FF8C7A" />
        </>
      );
    case "party":
      return (
        <>
          <Cheeks color="#FF8C7A" rx={8.5} ry={5.5} />
          <path d="M40 70l7 4-7 4M80 70l-7 4 7 4" {...line} strokeWidth={3.2} strokeLinejoin="round" />
          <path d="M49 83h22q-1 14-11 14t-11-14z" fill={INK} />
          <path d="M54 92q6-5 12 0q-2 4.5-6 4.5t-6-4.5z" fill="#FF8C7A" />
          <path d="M18 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#E3A82A" />
          <path d="M101 26l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#F2836A" />
          <circle cx="99" cy="92" r="3" fill="#A47FE3" />
          <circle cx="20" cy="96" r="2.5" fill="#6A9DF2" />
        </>
      );
  }
}

function Cheeks({ color, rx, ry }: { color: string; rx: number; ry: number }) {
  return (
    <>
      <ellipse cx="37.5" cy="82" rx={rx} ry={ry} fill={color} />
      <ellipse cx="82.5" cy="82" rx={rx} ry={ry} fill={color} />
    </>
  );
}
