"use client";
import { useState } from "react";
import Image from "next/image";
import { decorationAssets, type DecorationAsset } from "@/data/assets";

export default function DecorationLibrary({ onAdd }: { onAdd: (a: DecorationAsset) => void }) {
  const [tab, setTab] = useState("stickers");
  return (
    <aside className="panel library">
      <div className="chips">
        {[...new Set(decorationAssets.map((a) => a.category))].map((c) => (
          <button key={c} className={c === tab ? "on" : ""} onClick={() => setTab(c)}>
            {c === "stickers" ? "flowers & more" : c}
          </button>
        ))}
      </div>
      <div className="assets">
        {decorationAssets.filter((a) => a.category === tab).map((a) => (
          <button key={a.id} title={`Add ${a.name}`} draggable onClick={() => onAdd(a)}
            onDragStart={(e) => e.dataTransfer.setData("asset", a.id)}>
            <Image src={a.src} alt={a.name} width={56} height={56} unoptimized />
          </button>
        ))}
      </div>
    </aside>
  );
}
