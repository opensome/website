import { RELEASES } from "@/lib/site";
import { Icon } from "./icon";

const COLOURS = {
  ink: "bg-ink text-lime hover:bg-[#22380a]",
  lime: "bg-lime text-ink hover:bg-[#d8f79a]",
};

export function DownloadLinks({ colour = "ink", className = "" }: { colour?: keyof typeof COLOURS; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a href={RELEASES.android.url} className={`pill ${COLOURS[colour]}`}>
        <Icon name="android" /> Get it for Android
      </a>
      <a href={RELEASES.windows.url} className={`pill ${COLOURS[colour]}`}>
        <Icon name="window" /> Get it for Windows
      </a>
    </div>
  );
}
