"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function SizeSelector({ sizes }: { sizes: string[] }) {
  const [selected, setSelected] = useState(sizes[0]);
  return (
    <div className="mb-6.5 mt-2 flex flex-wrap gap-2" role="group" aria-label="Available sizes">
      {sizes.map((size) => (
        <button
          key={size}
          type="button"
          aria-pressed={selected === size}
          onClick={() => setSelected(size)}
          className={cn(
            "rounded-[9px] border border-line bg-card px-4 py-2.5 font-sans text-sm font-semibold text-soft transition-colors",
            "hover:border-forest hover:bg-forest hover:text-paper",
            selected === size && "border-forest bg-forest text-paper"
          )}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
