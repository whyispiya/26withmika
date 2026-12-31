
export interface DecorationAsset {
  id: string;
  name: string;
  category: string;
  src: string;
  width: number;
  height: number;
}

export const decorationAssets: DecorationAsset[] = [
  {
    id: "flower-01",
    name: "Little Flower",
    category: "stickers",
    src: "/assets/stickers/flower-01.svg",
    width: 120,
    height: 120,
  },
  {
    id: "flower-02",
    name: "Pink Flower",
    category: "stickers",
    src: "/assets/stickers/flower-02.svg",
    width: 120,
    height: 120,
  },
  {
    id: "heart-01",
    name: "Heart",
    category: "stickers",
    src: "/assets/stickers/heart-01.svg",
    width: 100,
    height: 100,
  },
  {
    id: "star-01",
    name: "Little Star",
    category: "stickers",
    src: "/assets/stickers/star-01.svg",
    width: 100,
    height: 100,
  },
  {
    id: "dove-01",
    name: "Little Dove",
    category: "stickers",
    src: "/assets/stickers/dove-01.svg",
    width: 150,
    height: 120,
  },
  {
    id: "washi-pink",
    name: "Pink Washi",
    category: "tape",
    src: "/assets/washi-tape/pink.svg",
    width: 180,
    height: 45,
  },
  {
    id: "washi-floral",
    name: "Floral Washi",
    category: "tape",
    src: "/assets/washi-tape/floral.svg",
    width: 180,
    height: 45,
  },
  {
    id: "paper-note",
    name: "Note Paper",
    category: "paper",
    src: "/assets/paper/note.svg",
    width: 220,
    height: 160,
  },
  {
    id: "paper-ripped",
    name: "Ripped Paper",
    category: "paper",
    src: "/assets/paper/ripped.svg",
    width: 220,
    height: 160,
  },
  {
    id: "frame-floral",
    name: "Floral Frame",
    category: "frames",
    src: "/assets/frames/floral.svg",
    width: 240,
    height: 280,
  },
];

const extras: Record<string, string[]> = {
  stars: ["✨", "🌟"], hearts: ["💗", "💌"], bows: ["🎀"], clips: ["📎", "🖇️"],
  doodles: ["➰", "〰️", "☁️"], cute: ["🧸", "🐰", "🍓"],
  labels: ["best day ever", "us ♡"], stamps: ["MEMORIES", "2026"],
};
Object.entries(extras).forEach(([category, list]) =>
  list.forEach((t, i) => {
    const word = category === "labels" || category === "stamps";
    const w = word ? 220 : 100;
    const box = word
      ? `<rect x="4" y="4" width="212" height="72" rx="8" fill="#fffaf0" stroke="#9a5f6d" stroke-width="4" ${category === "stamps" ? 'stroke-dasharray="8 6"' : ""}/>`
      : "";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${word ? 80 : 100}">${box}<text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="cursive" font-size="${word ? 30 : 76}" fill="#8a5262">${t}</text></svg>`;
    decorationAssets.push({ id: category + i, name: word ? t : `${category} ${i + 1}`, category,
      src: "data:image/svg+xml," + encodeURIComponent(svg), width: w, height: word ? 80 : 100 });
  })
);

["star", "cloud", "bunny", "cherry"].forEach((n) =>
  decorationAssets.push({ id: n, name: n, category: "stickers",
    src: `/assets/kawaii/${n}.svg`, width: 150, height: 150 })
);
