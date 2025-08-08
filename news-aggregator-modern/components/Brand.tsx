import { Newspaper } from "lucide-react";

export function Brand() {
  return (
    <div className="flex items-center gap-2">
      <Newspaper className="h-6 w-6" />
      <span className="font-semibold tracking-tight">Pulse</span>
    </div>
  );
}
