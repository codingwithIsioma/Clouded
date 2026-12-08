import { useEffect, useState } from "react";
import { BookOpen, Check, Globe, Plus, PlayCircle, Search } from "lucide-react";
import { uid, useStore } from "../store";
import type { Deadline, Resource, State } from "../types";
import { readingFor, searchLinks, type LearnLink } from "../lib/learn";
import { conceptMatches } from "../lib/text";
import { ResLink } from "./Vault";
import { toast } from "../ui";

export type LinkPick = { link: LearnLink; concept: string };

/** Adds a learning link to the vault, tagged with its concept. If the link is already there, adds the tag and links to it instead. */
export function addToVault(s: State, { link, concept }: LinkPick, links: Resource["links"] = []) {
  const existing = s.resources.find((r) => r.url === link.url);
  if (existing) {
    if (!existing.tags.some((t) => t.toLowerCase() === concept.toLowerCase())) existing.tags.push(concept);
    for (const l of links) if (!existing.links.some((x) => x.deadlineId === l.deadlineId && x.stepId === l.stepId && x.topicId === l.topicId)) existing.links.push(l);
    return;
  }
  s.resources.push({
    id: uid(),
    title: link.title,
    url: link.url,
    kind: "link",
    tags: [concept],
    module: "",
    status: "toread",
    notes: "",
    opened: false,
    links,
    createdAt: new Date().toISOString(),
  });
}

/** Vault links for a concept in an assignment: the assignment itself, plus each step that covers it. */
export const linksFor = (concept: string, deadline: Pick<Deadline, "id" | "steps">): Resource["links"] => [
  { deadlineId: deadline.id },
  ...deadline.steps
    .filter((st) => st.concepts.some((c) => c.toLowerCase() === concept.toLowerCase()))
    .map((st) => ({ deadlineId: deadline.id, stepId: st.id })),
];

/** Loads reading links (docs or Wikipedia) for each concept. */
function useReading(concepts: string[]) {
  const [reading, setReading] = useState<Record<string, LearnLink[]>>({});
  const key = concepts.join("\u0000");
  useEffect(() => {
    let live = true;
    for (const c of concepts)
      readingFor(c).then((links) => live && setReading((r) => (r[c] ? r : { ...r, [c]: links })));
    return () => void (live = false);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return reading;
}

const ICON = { docs: BookOpen, wikipedia: Globe, video: PlayCircle, search: Search };

/**
 * "Learn the concepts": reading links, videos and a web search for each concept, with a button to save
 * reading links to the vault. Pass `deadline` to save right away; pass `picked`/`onPick` to choose links
 * that are saved later (the plan preview saves them with the plan).
 */
export function ConceptLinks({
  concepts,
  deadline,
  picked,
  onPick,
  explain = false,
}: {
  concepts: string[];
  deadline?: Deadline;
  picked?: Map<string, LinkPick>;
  onPick?: (p: LinkPick) => void;
  explain?: boolean;
}) {
  const { state, update } = useStore();
  const reading = useReading(concepts);
  const inVault = (url: string) => state.resources.some((r) => r.url === url);

  const save = (p: LinkPick) => {
    if (onPick) return onPick(p);
    if (!deadline) return;
    update((s) => addToVault(s, p, linksFor(p.concept, deadline)));
    toast("Saved to your vault", `${p.link.title}, tagged “${p.concept}”`);
  };

  return (
    <div className="stack" style={{ gap: 12 }}>
      {concepts.map((c) => {
        const links = reading[c];
        const shown = new Set(links?.map((l) => l.url));
        const saved = state.resources.filter((r) => !shown.has(r.url) && conceptMatches(c, [r.title, r.module, r.notes, ...r.tags], r.tags));
        return (
          <div key={c} className="concept">
            <div className="row" style={{ gap: 10 }}>
              <b style={{ fontWeight: 550 }}>{c}</b>
              {explain && (
                <a className="small faint" href={`#/explain?topic=${encodeURIComponent(c)}`}>
                  explain it back →
                </a>
              )}
            </div>
            <div className="learn-links">
              {saved.slice(0, 3).map((r) => (
                <ResLink key={r.id} r={r} className="tag" title="In your vault">
                  {r.title}
                </ResLink>
              ))}
              {links === undefined && <span className="small faint">Finding links…</span>}
              {links?.map((l) => {
                const Icon = ICON[l.source];
                const done = inVault(l.url);
                const chosen = !done && !!picked?.has(l.url);
                return (
                  <span key={l.url} className="learn-link">
                    <a href={l.url} target="_blank" rel="noreferrer">
                      <Icon size={13} /> {l.title}
                    </a>
                    <button
                      className={`sm ${chosen ? "primary" : "ghost"}`}
                      disabled={done}
                      title={done ? "Already in your vault" : onPick ? "Save to your vault with the plan" : "Save to your vault"}
                      onClick={() => save({ link: l, concept: c })}
                    >
                      {done ? <Check size={13} /> : chosen ? <Check size={13} /> : <Plus size={13} />} {done ? "In vault" : chosen ? "Will save" : "Vault"}
                    </button>
                  </span>
                );
              })}
              {searchLinks(c).map((l) => {
                const Icon = ICON[l.source];
                return (
                  <a key={l.url} className="tag" href={l.url} target="_blank" rel="noreferrer" title={l.title}>
                    <Icon size={12} /> {l.source === "video" ? "Videos" : "Search"}
                  </a>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
