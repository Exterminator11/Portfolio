import "@fontsource/dotgothic16/latin-400.css";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import AgentTool from "./AgentTool";

export const metadata = {
  title: "Rachintosh — Rachit Das",
  description:
    "Rachit Das, AI/ML engineer at Acentra Health and computer science graduate student at George Washington University. Projects, publications and experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="alternate"
          type="application/json"
          title="Search Rachit Das’s portfolio"
          href="/api/portfolio"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="Portfolio for AI agents"
          href="/llms.txt"
        />
      </head>
      <body>
        <AgentTool />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
