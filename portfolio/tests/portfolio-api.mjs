import assert from "node:assert/strict";
import test from "node:test";

const origin = process.env.PORTFOLIO_URL || "http://127.0.0.1:3000";
async function query(params, status = 200) {
  const url = new URL("/api/portfolio", origin);
  url.search = new URLSearchParams(params);
  const response = await fetch(url);
  assert.equal(response.status, status);
  assert.equal(response.headers.get("access-control-allow-origin"), "*");
  return response.json();
}

test("portfolio discovery and source links", async () => {
  const docs = await fetch(new URL("/llms.txt", origin));
  assert.match(await docs.text(), /search_portfolio/);
  const { results, count } = await query({});
  assert.equal(count, results.length);
  for (const section of [
    "about",
    "projects",
    "research",
    "experience",
    "contact",
  ]) {
    assert.ok(
      results.some(
        (item) =>
          item.section === section && item.source.endsWith("#" + section),
      ),
    );
  }
  assert.ok(
    results.some(
      (item) => item.label === "Resume" && /^https:.*\.pdf$/.test(item.url),
    ),
  );
});

test("search combines filters and handles no matches", async () => {
  const data = await query({ section: "research", q: "HALLUCINATIONS qwen" });
  assert.deepEqual(
    data.results.map((item) => item.title),
    ["Universal Lies"],
  );
  assert.equal((await query({ q: "nonexistentportfolioitem" })).count, 0);
});

test("rejects invalid filters and writes", async () => {
  await query({ section: "constructor" }, 400);
  await query({ q: "x".repeat(201) }, 400);
  const res = await fetch(new URL("/api/portfolio", origin), {
    method: "POST",
  });
  assert.equal(res.status, 405);
});
