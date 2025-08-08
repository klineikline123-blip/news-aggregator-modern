'use client';
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { SourceKey } from "@/lib/feeds";

const SOURCES: (SourceKey | "all")[] = ["all", "fox", "dailywire", "yahoosports"];

export function SourceChips() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const selected = (searchParams.get("source") || "all") as "all" | SourceKey;

  function setSource(s: "all" | SourceKey) {
    const params = new URLSearchParams(searchParams);
    if (s === "all") params.delete("source"); else params.set("source", s);
    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {SOURCES.map((s) => (
        <button
          key={s}
          onClick={() => setSource(s)}
          className={`px-3 py-1.5 rounded-full border text-sm transition ${selected===s ? "bg-black text-white dark:bg-white dark:text-black" : "hover:shadow-card"}`}
        >
          {s === "all" ? "All" : s}
        </button>
      ))}
    </div>
  );
}
