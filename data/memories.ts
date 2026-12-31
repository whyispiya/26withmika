
import type { MonthPage } from "@/types/scrapbook";

const themes = [
  {
    id: "january",
    name: "January",
    background: "/assets/backgrounds/january.png",
    backgroundColor: "#f9e6ec",
  },
  {
    id: "february",
    name: "February",
    background: "/assets/backgrounds/february.png",
    backgroundColor: "#f2dce5",
  },
  {
    id: "march",
    name: "March",
    background: "/assets/backgrounds/march.png",
    backgroundColor: "#e2ead7",
  },
  {
    id: "april",
    name: "April",
    background: "/assets/backgrounds/april.png",
    backgroundColor: "#f7e9b9",
  },
  {
    id: "may",
    name: "May",
    background: "/assets/backgrounds/may.png",
    backgroundColor: "#f5d9e7",
  },
  {
    id: "june",
    name: "June",
    background: "/assets/backgrounds/june.png",
    backgroundColor: "#dce9ed",
  },
  {
    id: "july",
    name: "July",
    background: "/assets/backgrounds/july.png",
    backgroundColor: "#f3d4b7",
  },
  {
    id: "august",
    name: "August",
    background: "/assets/backgrounds/august.png",
    backgroundColor: "#e7dff1",
  },
  {
    id: "september",
    name: "September",
    background: "/assets/backgrounds/september.png",
    backgroundColor: "#e8dfce",
  },
  {
    id: "october",
    name: "October",
    background: "/assets/backgrounds/october.png",
    backgroundColor: "#efd7c7",
  },
  {
    id: "november",
    name: "November",
    background: "/assets/backgrounds/november.png",
    backgroundColor: "#dce3e6",
  },
  {
    id: "december",
    name: "December",
    background: "/assets/backgrounds/december.png",
    backgroundColor: "#e0e8d9",
  },
];

export const memories: MonthPage[] = themes.map((theme) => ({
  ...theme,
  elements: [],
}));

export const createInitialScrapbook = () => ({
  version: 1,
  months: memories.map((month) => ({
    ...month,
    elements: [],
  })),
});
