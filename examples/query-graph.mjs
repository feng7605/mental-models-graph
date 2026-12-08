#!/usr/bin/env node
/**
 * Zero-dependency CLI to explore the Model a Day 1,288-model concept graph.
 * Full interactive web graph: https://modeladay.com/graph/
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const graph = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/graph.json"), "utf8"));

const nodes = graph.nodes.map((n, idx) => ({
  idx, slug: n[0], en: n[1], zh: n[2], topic: n[3], tier: n[4], enSum: n[5], zhSum: n[6],
}));
const bySlug = new Map(nodes.map(n => [n.slug, n]));
const adj = Array.from({ length: nodes.length }, () => []);
for (const [a, b] of graph.edges) {
  adj[a].push(b);
  adj[b].push(a);
}

const findNode = (q) => {
  const s = String(q || "").toLowerCase();
  return bySlug.get(s) || nodes.find(n => n.slug.includes(s) || n.en.toLowerCase().includes(s) || n.zh.includes(q));
};

const [cmd = "hubs", arg1, arg2] = process.argv.slice(2);

if (cmd === "hubs") {
  const limit = Number(arg1) || 15;
  const top = [...nodes].sort((a, b) => adj[b.idx].length - adj[a.idx].length).slice(0, limit);
  for (const n of top) {
    console.log(`${String(adj[n.idx].length).padStart(2)} links | ${n.en} (${n.zh}) — https://modeladay.com/models/${n.slug}/`);
  }
} else if (cmd === "neighbors") {
  const n = findNode(arg1);
  if (!n) { console.error("Model not found:", arg1); process.exit(1); }
  console.log(`${n.en} (${n.zh}) [${n.topic}] — ${adj[n.idx].length} direct links`);
  console.log(`Summary: ${n.enSum}`);
  console.log(`Web: https://modeladay.com/models/${n.slug}/
`);
  for (const nb of adj[n.idx]) {
    const m = nodes[nb];
    console.log(`  -> ${m.en} (${m.zh}) [${m.slug}]`);
  }
} else if (cmd === "path") {
  const start = findNode(arg1);
  const end = findNode(arg2);
  if (!start || !end) { console.error("Specify two valid models, e.g.: path inversion margin-of-safety"); process.exit(1); }
  const prev = new Int32Array(nodes.length).fill(-1);
  const visited = new Uint8Array(nodes.length);
  const queue = [start.idx];
  visited[start.idx] = 1;
  let found = false;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    if (u === end.idx) { found = true; break; }
    for (const v of adj[u]) {
      if (!visited[v]) { visited[v] = 1; prev[v] = u; queue.push(v); }
    }
  }
  if (!found) { console.log("No path found."); process.exit(0); }
  const chain = [];
  for (let cur = end.idx; cur !== -1; cur = prev[cur]) chain.push(nodes[cur]);
  chain.reverse();
  console.log(`Shortest conceptual bridge (${chain.length - 1} hops):
`);
  chain.forEach((m, i) => console.log(`${i + 1}. ${m.en} (${m.zh}) — https://modeladay.com/models/${m.slug}/`));
} else {
  console.log("Usage: node examples/query-graph.mjs <hubs [N] | neighbors <slug> | path <from> <to>>");
}
