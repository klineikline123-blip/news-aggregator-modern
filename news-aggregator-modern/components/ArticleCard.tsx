import Image from "next/image";
import { Clock3, ExternalLink } from "lucide-react";
import type { Article } from "@/lib/news";
import { SOURCE_LABELS } from "@/lib/feeds";

export default function ArticleCard({ a }: { a: Article }) {
  return (
    <article className="border rounded-2xl overflow-hidden hover:shadow-card transition bg-white/60 dark:bg-slate-900/60 backdrop-blur">
      {a.image ? (
        <div className="relative h-48">
          {/* deliberately using next/image with fill for modern UI */}
          <Image src={a.image} alt="" fill className="object-cover" />
        </div>
      ) : null}
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span className="uppercase">{SOURCE_LABELS[a.source]}</span>
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-3.5 w-3.5" />
            {new Date(a.publishedAt).toLocaleString()}
          </span>
        </div>
        <h3 className="font-semibold leading-tight">{a.title}</h3>
        {a.summary ? <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">{a.summary}</p> : null}
        <a
          href={a.link}
          target="_blank"
          className="inline-flex items-center gap-1 text-sm font-medium hover:underline pt-1"
        >
          Read at source <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
