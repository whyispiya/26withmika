"use client";
import { useRef, type PointerEvent } from "react";
import Image from "next/image";
import type { ScrapbookElement as El, MonthPage } from "@/types/scrapbook";

const presets: Record<string, string> = {
  grayscale: "grayscale(1)", sepia: "sepia(1)",
  vintage: "sepia(.45) contrast(.9) saturate(.8)",
  soft: "brightness(1.08) contrast(.9) saturate(.85)",
  "black & white": "grayscale(1) contrast(1.4)",
};
const css = (e: El) => {
  const f = e.filters ?? {};
  return `brightness(${f.brightness ?? 100}%) contrast(${f.contrast ?? 100}%) saturate(${f.saturate ?? 100}%) sepia(${f.warmth ?? 0}%) ${presets[e.preset ?? ""] ?? ""}`;
};

interface Props {
  month: MonthPage;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onUpdate: (id: string, c: Partial<El>) => void;
  onDropAsset: (id: string, x: number, y: number) => void;
}

export default function ScrapbookCanvas({ month, selectedId, onSelect, onUpdate, onDropAsset }: Props) {
  const page = useRef<HTMLDivElement>(null);
  const act = useRef<{ mode: string; x: number; y: number; el: El; cx: number; cy: number; h: number } | null>(null);

  const start = (ev: PointerEvent<HTMLElement>, el: El, mode: string) => {
    ev.stopPropagation();
    ev.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur();
    const box = ev.currentTarget.closest<HTMLElement>(".item")!;
    const r = box.getBoundingClientRect();
    box.setPointerCapture(ev.pointerId);
    onSelect(el.id);
    act.current = { mode, x: ev.clientX, y: ev.clientY, el, cx: r.x + r.width / 2, cy: r.y + r.height / 2, h: box.offsetHeight };
  };

  const move = (ev: PointerEvent) => {
    const a = act.current;
    if (!a) return;
    const r = page.current!.getBoundingClientRect();
    const dx = ((ev.clientX - a.x) / r.width) * 100;
    const dy = ((ev.clientY - a.y) / r.height) * 100;
    const clamp = (n: number, max: number) => Math.max(0, Math.min(max, n));
    if (a.mode === "move")
      onUpdate(a.el.id, { x: clamp(a.el.x + dx, 100 - a.el.width), y: clamp(a.el.y + dy, 100 - (a.h / r.height) * 100) });
    else if (a.mode === "size")
      onUpdate(a.el.id, { width: Math.max(5, Math.min(80, 100 - a.el.x, a.el.width + dx)) });
    else
      onUpdate(a.el.id, { rotation: Math.round((Math.atan2(ev.clientY - a.cy, ev.clientX - a.cx) * 180) / Math.PI + 90) });
  };

  return (
    <div ref={page} className={`page ${month.id}`} onPointerDown={() => onSelect(null)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const r = page.current!.getBoundingClientRect();
        onDropAsset(e.dataTransfer.getData("asset"), ((e.clientX - r.x) / r.width) * 100, ((e.clientY - r.y) / r.height) * 100);
      }}>
      <h2 aria-label={month.name}>
        {[...month.name].map((c, i) => <span key={i} aria-hidden="true">{c}</span>)}
      </h2>
      {["cloud", "star", "cherry", "bunny"].map((n) => (
        <Image key={n} className={`trim ${n}`} src={`/assets/kawaii/${n}.svg`} alt="" width={120} height={120} unoptimized />
      ))}
      {month.elements.map((el) => (
        <div key={el.id}
          className={`item ${el.kind} ${el.frame ? "framed" : ""} ${selectedId === el.id ? "selected" : ""}`}
          style={{ left: `${el.x}%`, top: `${el.y}%`, width: `${el.width}%`, zIndex: el.zIndex,
            transform: `rotate(${el.rotation}deg)`, background: el.frame }}
          onPointerDown={(e) => start(e, el, "move")} onPointerMove={move}
          onPointerUp={(e) => {
            const a = act.current;
            if (a?.mode === "move" && Math.hypot(e.clientX - a.x, e.clientY - a.y) < 5)
              e.currentTarget.querySelector("textarea")?.focus();
            act.current = null;
          }} onPointerCancel={() => (act.current = null)}>
          {el.kind === "text" ? (
            <textarea aria-label="Note" value={el.text ?? ""} onFocus={() => onSelect(el.id)}
              onPointerDown={(e) => { if (e.currentTarget === document.activeElement) e.stopPropagation(); }} onChange={(e) => onUpdate(el.id, { text: e.target.value })} />
          ) : (
            <div className="media" style={{ aspectRatio: el.ratio ?? (el.width * 0.75) / el.height }}>
              {el.src ? (
                <Image src={el.src} alt={el.kind} fill unoptimized draggable={false}
                  style={{ filter: css(el), objectFit: el.kind === "photo" || el.kind === "polaroid" ? "cover" : "contain" }} />
              ) : (
                <div className="placeholder" style={{ filter: css(el) }}>🌷<small>your photo here</small></div>
              )}
            </div>
          )}
          {el.kind === "polaroid" && (
            <input aria-label="Caption" value={el.text ?? ""} onPointerDown={(e) => { e.stopPropagation(); onSelect(el.id); }}
              onChange={(e) => onUpdate(el.id, { text: e.target.value })} />
          )}
          {selectedId === el.id && (
            <>
              <i className="turn" onPointerDown={(e) => start(e, el, "turn")}>↻</i>
              <i className="grow" onPointerDown={(e) => start(e, el, "size")}>↘</i>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
