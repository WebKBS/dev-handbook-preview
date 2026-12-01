import { RAW } from "./fileStore";

export type PreviewIndex = Record<
  string, // domain
  Record<
    string, // slug
    string[] // exampleIds
  >
>;

function parseParts(path: string) {
  // path 예: "../../previews/react/use-state/counter/components/Counter.jsx"
  const idx = path.indexOf("/previews/");
  if (idx < 0) return null;

  const rest = path.slice(idx + "/previews/".length); // "react/use-state/counter/..."
  const parts = rest.split("/");

  const [domain, slug, exampleId] = parts;
  if (!domain || !slug || !exampleId) return null;

  return { domain, slug, exampleId };
}

export function buildPreviewIndex(): PreviewIndex {
  const examplesBySlug: Record<string, Record<string, Set<string>>> = {};

  for (const p of Object.keys(RAW)) {
    const parsed = parseParts(p);
    if (!parsed) continue;

    const { domain, slug, exampleId } = parsed;

    const slugs = (examplesBySlug[domain] ??= {});
    (slugs[slug] ??= new Set()).add(exampleId);
  }

  const index: PreviewIndex = {};
  for (const [domain, slugs] of Object.entries(examplesBySlug)) {
    index[domain] = {};
    for (const [slug, exampleIds] of Object.entries(slugs)) {
      index[domain][slug] = Array.from(exampleIds).sort();
    }
  }

  return index;
}
