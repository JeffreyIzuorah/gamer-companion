// A coloured tile with a game's initials; the colour is stable per title.
const GRADIENTS = [
  "from-violet-500 to-fuchsia-500",
  "from-cyan-400 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-amber-400 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-indigo-500 to-violet-500",
  "from-sky-400 to-indigo-500",
  "from-lime-400 to-emerald-500",
];

function hash(text: string): number {
  let h = 0;
  for (const ch of text.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

function initials(title: string): string {
  const words = title.split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words[0][0] + words[1][0] : title.slice(0, 2);
  return letters.toUpperCase();
}

const SIZES = {
  sm: "h-10 w-10 rounded-xl text-sm",
  lg: "h-16 w-16 rounded-2xl text-xl",
};

export function GameAvatar({ title, size = "sm" }: { title: string; size?: keyof typeof SIZES }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center bg-gradient-to-br font-bold text-white shadow-lg shadow-black/30 ${GRADIENTS[hash(title) % GRADIENTS.length]} ${SIZES[size]}`}
    >
      {initials(title)}
    </span>
  );
}
