"use client";

import { useEffect } from "react";
import { sections, searchPortfolio } from "./search";

const tool = {
  name: "search_portfolio",
  description:
    "Search Rachit Das’s public portfolio for education, skills, work experience, projects, papers, contact links or résumé. Omit filters to list everything.",
  annotations: { readOnlyHint: true },
  inputSchema: {
    type: "object",
    properties: {
      section: { type: "string", enum: sections },
      q: {
        type: "string",
        maxLength: 200,
        description:
          "Keywords that must all occur in one record. Case insensitive.",
      },
    },
    additionalProperties: false,
  },
  execute: async (input) => JSON.stringify(searchPortfolio(input)),
};

export default function AgentTool() {
  useEffect(() => {
    const context = document.modelContext ?? navigator.modelContext;
    if (!context?.registerTool) return;
    const controller = new AbortController();
    async function register() {
      try {
        await context.registerTool(tool, { signal: controller.signal });
      } catch (error) {
        if (!controller.signal.aborted)
          console.warn("WebMCP registration unavailable", error);
      }
    }
    register();
    return () => controller.abort();
  }, []);
  return null;
}
