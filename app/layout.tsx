import type { Metadata } from "next";
import { Cherry_Bomb_One, Gaegu } from "next/font/google";
import "./globals.css";

const hand = Gaegu({ weight: "700", variable: "--font-hand", subsets: ["latin"] });
const body = Cherry_Bomb_One({ weight: "400", variable: "--font-title", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My Little Scrapbook",
  description: "A month-by-month memory book",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hand.variable} ${body.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
