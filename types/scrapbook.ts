
export type ElementKind = "photo" | "sticker" | "tape" | "paper" | "text" | "polaroid";

export interface ScrapbookElement {
  id: string;
  kind: ElementKind;
  src?: string;
  text?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  ratio?: number;
  frame?: string;
  filters?: Partial<Record<"brightness" | "contrast" | "saturate" | "warmth", number>>;
  preset?: string;
}

export interface MonthPage {
  id: string;
  name: string;
  background: string;
  backgroundColor: string;
  elements: ScrapbookElement[];
}

export interface ScrapbookState {
  version: number;
  months: MonthPage[];
}
