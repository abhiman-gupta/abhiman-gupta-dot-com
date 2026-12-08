// What the Home "Featured" rail shows, in order. Mix projects, photo collections and (later) articles freely.
//   { kind: "project" }                     → the featured project from professional.ts (Pocket Pol)
//   { kind: "photos", slug: "ashley" }      → a collection folder in photography/locations/; links to it on the Photography page
//   { kind: "article", title, line, href, meta, image? } → an article (none yet); image is a path in public/, optional
// Picked 2026-12-07 from the card-rail test: Pocket Pol plus two photo collections.

export type FeaturedEntry =
  | { kind: "project" }
  | { kind: "photos"; slug: string }
  | { kind: "article"; title: string; line: string; href: string; meta: string; image?: string };

export const homeFeatured: FeaturedEntry[] = [
  { kind: "project" },
  { kind: "photos", slug: "albuquerque" },
  { kind: "photos", slug: "ashley" },
];
