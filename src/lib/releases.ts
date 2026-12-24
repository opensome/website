import { cacheLife } from "next/cache";
import { REPOSITORY } from "./site";

const API = "https://api.github.com/repos/opensome/some/releases?per_page=100";

type Release = {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  assets: { name: string; browser_download_url: string }[];
};

/** Without an answer from GitHub, the buttons lead to its release pages and name no version. */
const UNKNOWN = {
  android: { version: "", url: `${REPOSITORY}/releases/latest` },
  windows: { version: "", url: `${REPOSITORY}/releases` },
};

/**
 * The newest release that has this file, with the file's address. The two apps are released on their
 * own, and a release is up for some minutes before its files are.
 */
function newest(releases: Release[], ending: string) {
  for (const { tag_name, draft, prerelease, assets } of releases) {
    const file = assets.find(({ name }) => name.endsWith(ending));
    if (file && !draft && !prerelease) {
      return { version: tag_name.replace(/^.*v/, ""), url: file.browser_download_url };
    }
  }
}

async function ask(): Promise<Release[] | null> {
  try {
    const answer = await fetch(API, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(5000),
    });
    return answer.ok ? await answer.json() : null;
  } catch {
    return null;
  }
}

/** What the download buttons lead to, from the app's releases on GitHub. */
export async function getReleases() {
  "use cache";
  const releases = await ask();
  if (!releases) {
    // Ask again soon, but not with every visit: GitHub limits how often it answers.
    cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
    return UNKNOWN;
  }
  cacheLife("hours");
  return {
    android: newest(releases, "-arm64-v8a.apk") ?? UNKNOWN.android,
    windows: newest(releases, "-x64-setup.exe") ?? UNKNOWN.windows,
  };
}
