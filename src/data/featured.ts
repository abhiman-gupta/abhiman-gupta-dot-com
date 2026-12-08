// What the Home "Featured" rail shows, in order. Mix projects, photo collections and (later) articles freely.
//   { kind: "project" }                     → the featured project from professional.ts (Pocket Pol)
//   { kind: "photos", slug: "ashley", photo: "02.jpg", focus: "50% 30%" }
//        → a collection folder in photography/locations/; links to it on the Photography page. The card shows one headline
//          photo: "photo" is its file name (default: the collection's first photo). The card's picture is square, so a
//          portrait or landscape photo is cropped; "focus" is the CSS object-position that keeps the subject in frame
//          (default "50% 50%", the middle; "50% 30%" keeps more of the top, e.g. a face). "title" replaces the card's
//          heading (default: the collection's name).
//   { kind: "article", title, line, href, meta, image? } → an article (none yet); image is a path in public/, optional
// Picked 2026-12-07 from the card-rail test: Pocket Pol plus two photo collections, one headline photo each (Abhiman found
// the three-photo collage cropped too oddly). Trimmed to Pocket Pol + New Mexico on 2026-12-08.

export type FeaturedEntry =
  | { kind: "project" }
  | { kind: "photos"; slug: string; photo?: string; focus?: string; title?: string }
  | { kind: "article"; title: string; line: string; href: string; meta: string; image?: string };

export const homeFeatured: FeaturedEntry[] = [
  { kind: "project" },
  { kind: "photos", slug: "albuquerque", photo: "01.jpg", focus: "50% 40%", title: "Photos from New Mexico" }, // the balloon and flag
];
