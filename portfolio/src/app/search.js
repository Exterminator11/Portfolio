import { about, projects, jobs, papers, links } from "./files";

const site = "https://rachitdas.vercel.app";
const records = {
  about: [about],
  experience: jobs.map(([organization, role, previous, ...highlights]) => ({
    organization,
    roles: [role, previous].filter(Boolean),
    highlights,
  })),
  projects: projects.map(([title, description, tools, url]) => ({
    title,
    description,
    tools: tools.split(" · "),
    url,
  })),
  research: papers.map(([title, publication, authors, summary, url]) => ({
    title,
    publication,
    authors,
    summary,
    url,
  })),
  contact: Object.entries(links).map(([label, url]) => ({
    label,
    url: new URL(url, site).href,
  })),
};
export const sections = Object.keys(records);

function searchable(value) {
  return typeof value === "string"
    ? value
    : Object.values(value).map(searchable).join(" ");
}

export function searchPortfolio({ section, q = "" } = {}) {
  if (section !== undefined && !sections.includes(section)) {
    return { error: "Unknown section", sections };
  }
  if (typeof q !== "string" || q.length > 200)
    return { error: "Use a query of up to 200 characters." };
  const terms = q.toLowerCase().trim().split(/\s+/);
  const results = [];
  for (const key of section ? [section] : sections) {
    for (const item of records[key]) {
      const text = searchable(item).toLowerCase();
      if (terms.every((term) => text.includes(term)))
        results.push({
          section: key,
          source: site + "/portfolio#" + key,
          ...item,
        });
    }
  }
  return { name: about.name, count: results.length, results };
}
