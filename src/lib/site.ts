export const REPOSITORY = "https://github.com/opensome/some";

export const LICENSE = `${REPOSITORY}/blob/main/LICENSE`;

/** The page's parts, in order. The ids are the anchors the player moves between. */
export const CHAPTERS = [
  { id: "start", title: "Some" },
  { id: "simple", title: "Simple" },
  { id: "opinionated", title: "Opinionated" },
  { id: "media", title: "Media" },
  { id: "experience", title: "Experience" },
  { id: "get", title: "Get Some" },
] as const;
