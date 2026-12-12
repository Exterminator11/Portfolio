import "@fontsource/dotgothic16/latin-400.css";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata = {
  title: "Rachintosh — Rachit Das",
  description:
    "Rachit Das, AI/ML engineer at Acentra Health and computer science graduate student at George Washington University. Projects, publications and experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
