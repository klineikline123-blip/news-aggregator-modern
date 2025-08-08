'use client';
import { Search } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchBar() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [q, setQ] = useState(searchParams.get("q") || "");

  const updateQuery = useDebouncedCallback((value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set("q", value); else params.delete("q");
    router.replace(`${pathname}?${params.toString()}`);
  }, 300);

  useEffect(() => { updateQuery(q); }, [q]);

  return (
    <div className="flex items-center gap-2 rounded-xl border px-3 py-2">
      <Search className="h-4 w-4 opacity-60" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search headlines..."
        className="bg-transparent outline-none w-full text-sm"
      />
    </div>
  );
}
