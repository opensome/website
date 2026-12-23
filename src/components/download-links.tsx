import { RELEASES } from "@/lib/site";
import { Icon } from "./icon";

export function DownloadLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a href={RELEASES.android.url} className="pill bg-ink text-lime hover:bg-[#22380a]">
        <Icon name="android" /> Get it for Android
      </a>
      <a href={RELEASES.windows.url} className="pill bg-ink text-lime hover:bg-[#22380a]">
        <Icon name="window" /> Get it for Windows
      </a>
    </div>
  );
}
