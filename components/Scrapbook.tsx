
"use client";

import { useState } from "react";
import ScrapbookCanvas from "./ScrapbookCanvas";
import DecorationLibrary from "./DecorationLibrary";
import EditorToolbar from "./EditorToolbar";
import { useScrapbook } from "@/hooks/useScrapbook";
import Letter from "./Letter";
import type {
  ScrapbookElement,
  MonthPage,
} from "@/types/scrapbook";
import { decorationAssets, type DecorationAsset } from "@/data/assets";

export default function Scrapbook() {
  const {
    state,
    loaded,
    saveError,
    addElement,
    updateElement,
    deleteElement,
    reset,
  } = useScrapbook();

  const [activeMonth, setActiveMonth] = useState("january");
  const [selection, setSelection] = useState<{
    month: string;
    id: string;
  } | null>(null);
  const [showLibrary, setShowLibrary] = useState(false);
  const [open, setOpen] = useState(false);
  const [secret, setSecret] = useState(false);
  const [back, setBack] = useState(false);

  if (!loaded) return <div className="loading">Opening your scrapbook…</div>;

    if (!open)
    return (
      <main className="cover">
        <div className="art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/landing/cover.png" alt="Our Recap, lets see our journey" />
          <button className="open-btn" aria-label="Open our scrapbook" onClick={() => setOpen(true)} />
          <button className="seal" aria-label="A tiny heart" onClick={() => setSecret(!secret)}>♥</button>
          {secret && <div className="secret" role="status">Of all the days this year, my favourites were the ordinary ones with you. ♡</div>}
        </div>
      </main>
    );

  const month = state.months.find((m) => m.id === activeMonth) as MonthPage;
  const selected = month.elements.find((e) => e.id === selection?.id);
  const top = Math.max(0, ...month.elements.map((e) => e.zIndex)) + 1;

  const add = (e: Omit<ScrapbookElement, "id" | "zIndex">) => {
    const id = crypto.randomUUID();
    addElement(activeMonth, { ...e, id, zIndex: top });
    setSelection({ month: activeMonth, id });
    setShowLibrary(false);
  };

  const addAsset = (a: DecorationAsset, x = 40, y = 35) =>
    add({ kind: a.category === "tape" ? "tape" : a.category === "paper" ? "paper" : "sticker",
      src: a.src, x: Math.min(x, 85), y: Math.min(y, 80), width: a.width / 12, height: a.height / 12,
      ratio: a.width / a.height, rotation: Math.round(Math.random() * 12 - 6) });

  // Shrink photos so they fit in browser storage.
  const readPhoto = async (file: File, done: (src: string) => void) => {
    try {
      const img = await createImageBitmap(file);
      const k = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = img.width * k;
      c.height = img.height * k;
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      done(c.toDataURL("image/jpeg", 0.8));
    } catch {
      alert("That image could not be opened. Try a JPG or PNG.");
    }
  };

  const update = (c: Partial<ScrapbookElement>) => selected && updateElement(activeMonth, selected.id, c);

  return (
    <main className={back ? "editor back" : "editor"}>
      <header>
        <button onClick={() => setOpen(false)}>2026</button>
        <nav aria-label="Months">
          {state.months.map((m) => (
          <button
            key={m.id}
            className={m.id === activeMonth ? "on" : ""}
            onClick={() => {
              setBack(state.months.indexOf(m) < state.months.indexOf(month));
              setActiveMonth(m.id);
              setSelection(null);
            }}
          >
            {m.name.slice(0, 3)}
          </button>
        ))}
          <Letter />
        </nav>
      </header>
      {saveError && <p className="warn" role="alert">Storage is full, so recent changes are not saved. Delete a photo to free space.</p>}

      <ScrapbookCanvas key={activeMonth} month={month} selectedId={selection?.id ?? null}
        onSelect={(id) => setSelection(id ? { month: activeMonth, id } : null)}
        onUpdate={(id, c) => updateElement(activeMonth, id, c)}
        onDropAsset={(id, x, y) => { const a = decorationAssets.find((d) => d.id === id); if (a) addAsset(a, x, y); }} />

      <div className="dock">
        <label className="file">+ Photo
          <input type="file" accept="image/*" onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) readPhoto(f, (src) => add({ kind: "photo", src, x: 40, y: 30, width: 24, height: 24, ratio: 1, rotation: 3, frame: "#fffdf8" }));
            e.target.value = "";
          }} />
        </label>
        <button onClick={() => add({ kind: "text", text: "Write something…", x: 40, y: 45, width: 24, height: 12, rotation: -3 })}>+ Note</button>
        <button onClick={() => { setShowLibrary(!showLibrary); setSelection(null); }}>✿ Stickers</button>
        <button onClick={() => { if (confirm("Reset every month?")) { reset(); setSelection(null); } }}>Reset all</button>
      </div>

      {selected ? (
        <EditorToolbar element={selected} onUpdate={update}
          onReplace={(f) => readPhoto(f, (src) => update({ src }))}
          onDelete={() => { deleteElement(activeMonth, selected.id); setSelection(null); }}
          onDuplicate={() => add({ ...selected, kind: selected.kind === "polaroid" ? "photo" : selected.kind,
            frame: selected.kind === "polaroid" ? selected.frame ?? "#fffdf8" : selected.frame,
            x: Math.min(75, selected.x + 4), y: Math.min(75, selected.y + 4) })}
          onLayer={(d) => update({ zIndex: d === "up" ? top : Math.max(0, Math.min(...month.elements.map((e) => e.zIndex)) - 1) })} />
      ) : (
        showLibrary && <DecorationLibrary onAdd={addAsset} />
      )}
    </main>
  );
}
