"use client";
import { useState } from "react";
import { ProductGrid } from "@/components/ui-parts";
import type { Product } from "@/lib/data";

// shortcut: the original loads each tab from a collection via JS; here a tab shows cloned products whose
// title/type matches the tab label (or all of them when nothing matches).
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default function ProductTabs({ tabs, items }: { tabs: string[]; items: Product[] }) {
  const [active, setActive] = useState(0);
  const words = norm(tabs[active] ?? "").split(/[^a-z]+/).filter((w) => w.length > 2);
  const hit = items.filter((p) => words.length && words.every((w) => norm(p.title + " " + p.type).includes(w)));
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setActive(i)}
            className={`rounded-full border px-4 py-1.5 text-sm ${i === active ? "border-main bg-main text-white" : "border-[#ebebeb] bg-white hover:border-main"}`}>
            {t}
          </button>
        ))}
      </div>
      <ProductGrid items={(hit.length ? hit : items).slice(0, 10)} />
    </>
  );
}
