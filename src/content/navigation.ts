/** Primary navigation. `match` decides which item is highlighted for the current route. */
export const NAV = [
  { label: "Home", path: "/", match: (p: string) => p === "/" },
  { label: "About", path: "/about", match: (p: string) => p === "/about" },
  { label: "Projects", path: "/projects", match: (p: string) => p.startsWith("/projects") },
  { label: "Tech Stack", path: "/tech", match: (p: string) => p === "/tech" },
  { label: "Journey", path: "/journey", match: (p: string) => p === "/journey" },
  { label: "Contact", path: "/contact", match: (p: string) => p === "/contact" },
];
