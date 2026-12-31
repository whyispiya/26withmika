"use client";
import type { ScrapbookElement as El } from "@/types/scrapbook";

interface Props {
  element: El;
  onUpdate: (c: Partial<El>) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onLayer: (d: "up" | "down") => void;
  onReplace: (f: File) => void;
}

export default function EditorToolbar({ element: el, onUpdate, onDelete, onDuplicate, onLayer, onReplace }: Props) {
  const photo = el.kind === "photo" || el.kind === "polaroid";
  const slider = (label: string, value: number, min: number, max: number, set: (n: number) => void) => (
    <label key={label}>{label}
      <input type="range" min={min} max={max} value={value} onChange={(e) => set(+e.target.value)} />
    </label>
  );
  return (
    <aside className="panel toolbar">
      <div className="chips">
        <button onClick={() => onLayer("up")}>Forward</button>
        <button onClick={() => onLayer("down")}>Backward</button>
        <button onClick={onDuplicate}>Duplicate</button>
        {el.kind !== "polaroid" && <button onClick={onDelete}>Delete</button>}
      </div>
      {slider("Size", el.width, 5, 80, (width) => onUpdate({ width }))}
      {slider("Rotate", el.rotation, -180, 180, (rotation) => onUpdate({ rotation }))}
      {photo && (
        <>
          <label className="file">Choose photo
            <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && onReplace(e.target.files[0])} />
          </label>
          <div className="chips">
            {["#fffdf8", "#f6dbe2", "#eadcc8", "#5c474b"].map((c) => (
              <button key={c} className="swatch" style={{ background: c }} aria-label={`Border ${c}`} onClick={() => onUpdate({ frame: c })} />
            ))}
            {el.kind === "photo" && <button onClick={() => onUpdate({ frame: undefined })}>No border</button>}
            {([["Square", 1], ["Portrait", 0.8], ["Wide", 1.4]] as const).map(([n, ratio]) => (
              <button key={n} onClick={() => onUpdate({ ratio })}>{n}</button>
            ))}
          </div>
          {(["brightness", "contrast", "saturate", "warmth"] as const).map((k) =>
            slider(k === "saturate" ? "saturation" : k, el.filters?.[k] ?? (k === "warmth" ? 0 : 100),
              k === "warmth" ? 0 : 50, k === "warmth" ? 80 : 150,
              (n) => onUpdate({ filters: { ...el.filters, [k]: n } })))}
          <div className="chips">
            {["grayscale", "vintage", "sepia", "soft", "black & white"].map((p) => (
              <button key={p} className={el.preset === p ? "on" : ""} onClick={() => onUpdate({ preset: p })}>{p}</button>
            ))}
            <button onClick={() => onUpdate({ preset: undefined, filters: undefined })}>Reset</button>
          </div>
        </>
      )}
    </aside>
  );
}
