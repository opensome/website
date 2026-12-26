import { LICENSE, REPOSITORY } from "@/lib/site";
import styles from "./credits.module.css";

type Credit = { role: string; names: { name: string; url: string }[]; note?: string };

const CREDITS: Credit[] = [
  { role: "YouTube", names: [{ name: "NewPipe Extractor", url: "https://github.com/TeamNewPipe/NewPipeExtractor" }] },
  { role: "Playback on Windows", names: [{ name: "mpv", url: "https://mpv.io" }] },
  {
    role: "Skipped segments",
    names: [{ name: "SponsorBlock", url: "https://sponsor.ajay.app" }],
    note: "Data under CC BY-NC-SA 4.0",
  },
  {
    role: "Song recognition",
    names: [
      { name: "SongRec", url: "https://github.com/marin-m/SongRec" },
      { name: "Audile", url: "https://github.com/AudileTeam/Audile" },
    ],
  },
  {
    role: "File transfer and sync",
    names: [{ name: "LocalSend", url: "https://localsend.org" }],
    note: "Its core, under the Apache License 2.0",
  },
  {
    role: "The film in the pictures",
    names: [{ name: "Big Buck Bunny", url: "https://peach.blender.org" }],
    note: "Blender Foundation, CC BY 3.0",
  },
  { role: "Source code", names: [{ name: "On GitHub", url: REPOSITORY }] },
  { role: "License", names: [{ name: "GPL-3.0", url: LICENSE }] },
];

/** Who made the parts, rolling by as they do after a film. */
export function Credits() {
  return (
    <div className={`${styles.credits} page-x`}>
      <h3 className="display">Credits</h3>
      <dl>
        {CREDITS.map(({ role, names, note }) => (
          <div key={role}>
            <dt>{role}</dt>
            <dd>
              {names.map(({ name, url }) => (
                <a key={name} href={url}>
                  {name}
                </a>
              ))}
              {note && <small>{note}</small>}
            </dd>
          </div>
        ))}
      </dl>
      <p>
        Some is not affiliated with, endorsed by, or sponsored by YouTube or Google LLC. YouTube and YouTube Music are
        trademarks of Google LLC.
      </p>
    </div>
  );
}
