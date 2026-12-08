/**
 * Learning links for a concept: official docs from a checked list (src/data/docs.ts),
 * a real Wikipedia article for anything not on that list, and video/web searches.
 * No links are made up: docs are pre-checked, Wikipedia comes from its own search.
 */
import { DOCS, type DocEntry } from "../data/docs";

export type LearnSource = "docs" | "wikipedia" | "video" | "search";
export type LearnLink = { url: string; title: string; source: LearnSource };

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const wordRe = (k: string) => new RegExp(`(^|[^a-z0-9])${k.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}(s|es)?($|[^a-z0-9])`);

/** Words that mean different things in different tools: they only match when they're the whole concept name. */
const GENERIC = new Set([
  "modules", "providers", "variables", "input variables", "backends", "state file", "service", "services", "volumes", "secret", "secrets",
  "deployment", "deployments", "pod", "pods", "namespace", "namespaces", "compose", "branches", "branching", "node", "cloud", "logs",
  "logging", "pipelines", "nat", "terminal", "command line", "certificates", "containers", "container", "monitoring", "serverless", "cdn",
  "version control", "ip address", "subnet", "subnets", "alb", "elb", "iac", "igw", "pvc", "tcp", "ssl", "tls", "http", "https",
]);

/** The best docs entry for a concept: an exact name first, then the longest name it contains. */
export function docFor(concept: string): DocEntry | undefined {
  const c = norm(concept);
  const exact = DOCS.find((d) => d.keys.some((k) => k === c || `${k}s` === c));
  if (exact) return exact;
  let best: { d: DocEntry; len: number } | undefined;
  for (const d of DOCS)
    for (const k of d.keys) if (!GENERIC.has(k) && k.length >= 2 && wordRe(k).test(c) && (!best || k.length > best.len)) best = { d, len: k.length };
  return best?.d;
}

/** What to search for: the docs entry's specific query, or the concept itself. */
export const queryFor = (concept: string) => docFor(concept)?.query ?? concept;

export function searchLinks(concept: string): LearnLink[] {
  const q = queryFor(concept);
  return [
    { source: "video", title: `${q}: video tutorials`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${q} tutorial`)}` },
    { source: "search", title: `${q}: search the web`, url: `https://www.google.com/search?q=${encodeURIComponent(`${q} explained`)}` },
  ];
}

const wikiCache = new Map<string, Promise<LearnLink | null>>();

/** A Wikipedia article for the concept, found with Wikipedia's own search (so it exists). */
export function wikiFor(concept: string): Promise<LearnLink | null> {
  const q = queryFor(concept);
  const hit = wikiCache.get(q);
  if (hit) return hit;
  const p = fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=1&srwhat=text&format=json&origin=*`)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      const title: string | undefined = d?.query?.search?.[0]?.title;
      return title ? { source: "wikipedia" as const, title: `${title} (Wikipedia)`, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}` } : null;
    })
    .catch(() => {
      wikiCache.delete(q); // try again next time (probably offline)
      return null;
    });
  wikiCache.set(q, p);
  return p;
}

/** The reading link(s) for a concept: official docs if we know them, otherwise Wikipedia. */
export async function readingFor(concept: string): Promise<LearnLink[]> {
  const d = docFor(concept);
  if (d) return [{ source: "docs", title: d.title, url: d.url }];
  const w = await wikiFor(concept);
  return w ? [w] : [];
}
