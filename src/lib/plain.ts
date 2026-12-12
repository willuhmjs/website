// Path helpers for the plain version of the site (/plain/), which mirrors
// every pretty route at a 1:1 path. See src/layouts/PlainLayout.astro.

/** Map a pretty pathname to its plain counterpart. */
export function plainPath(pathname: string): string {
  return `/plain${pathname.endsWith("/") ? pathname : `${pathname}/`}`;
}

/** Map a plain pathname back to the pretty site (inverse of plainPath). */
export function prettyPath(pathname: string): string {
  return pathname.replace(/^\/plain(?=\/|$)/, "") || "/";
}

/** Reduce HTML in content (e.g. experience subtitles) to clean text for the
 * plain version, where all output is escaped and markup would show raw. */
export function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, ", ")
    .replace(/<[^>]+>/g, "")
    .trim();
}
