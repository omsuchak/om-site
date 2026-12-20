import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FAVORITE_MEDIA_LISTS } from "@/content/lists";
import { MediaBookLoader } from "@/components/lists/MediaBookLoader";

export const metadata = {
  title: "Favorite Media — Om Suchak",
};

export default function ListsPage() {
  return (
    <main className="min-h-screen bg-[#16110e] px-5 py-8 text-amber-50 sm:px-10 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between border-b border-amber-200/12 pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-amber-200/15 bg-amber-950/35 px-4 py-1.5 text-xs font-medium text-amber-100/80 transition hover:border-amber-300/40 hover:text-amber-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Om&apos;s desk</span>
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-200/45">
            omsuchak.com/lists
          </span>
        </div>

        <MediaBookLoader sections={FAVORITE_MEDIA_LISTS} />
      </div>
    </main>
  );
}
