import { getReleases } from "@/lib/releases";
import { Icon } from "./icon";

/** Where there is no room for the whole label, it is only read out. */
const START = "max-sm:sr-only [@media(max-height:480px)]:sr-only";

const COLOURS = {
  ink: "bg-ink text-lime hover:bg-[#22380a]",
  lime: "bg-lime text-ink hover:bg-[#d8f79a]",
};

export async function DownloadLinks({
  colour = "ink",
  className = "",
}: {
  colour?: keyof typeof COLOURS;
  className?: string;
}) {
  const { android, windows } = await getReleases();
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a href={android.url} className={`pill max-sm:px-4 ${COLOURS[colour]}`}>
        <Icon name="android" />
        <span>
          <span className={START}>Get it for </span>
          Android
        </span>
      </a>
      <a href={windows.url} className={`pill max-sm:px-4 ${COLOURS[colour]}`}>
        <Icon name="window" />
        <span>
          <span className={START}>Get it for </span>
          Windows
        </span>
      </a>
    </div>
  );
}
