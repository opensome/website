export const REPOSITORY = "https://github.com/opensome/some";

export const LICENSE = `${REPOSITORY}/blob/main/LICENSE`;

/** The releases the buttons lead to. Both apps are released on their own. */
export const RELEASES = {
  android: { version: "0.26.0", url: `${REPOSITORY}/releases/latest` },
  windows: { version: "0.1.0", url: `${REPOSITORY}/releases/tag/desktop-v0.1.0` },
} as const;

/** The page's parts, in order. The ids are the anchors the player moves between. */
export const CHAPTERS = [
  { id: "start", title: "Some" },
  { id: "simple", title: "Simple" },
  { id: "opinionated", title: "Opinionated" },
  { id: "media", title: "Media" },
  { id: "experience", title: "Experience" },
  { id: "get", title: "Get Some" },
] as const;
