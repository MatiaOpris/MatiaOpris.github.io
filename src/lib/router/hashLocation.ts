export type HashLocation = { path: string; query: string };

/** Parse `#/path?query` from the current URL. GitHub Pages friendly: no server routing needed. */
export function readHashLocation(): HashLocation {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = raw.split("?");
  return { path: path.startsWith("/") ? path : `/${path}`, query };
}
