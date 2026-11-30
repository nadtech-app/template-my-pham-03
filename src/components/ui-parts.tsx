import Link from "next/link";
import { articles, discount, money, site, type Product } from "@/lib/data";

export function ProductCard({ p }: { p: Product }) {
  const off = discount(p);
  return (
    <div className="group relative overflow-hidden rounded-[10px] bg-white pb-3 shadow-[0_0_6px_rgba(0,0,0,0.08)] transition hover:shadow-lg">
      {off > 0 && (
        <span className="absolute left-2 top-2 z-10 rounded-full bg-[#ff0000] px-2 py-0.5 text-xs font-bold text-white">-{off}%</span>
      )}
      <Link href={`/${p.slug}`} className="block aspect-square overflow-hidden p-3">
        <img src={p.images[0]} alt={p.title} loading="lazy" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="px-3">
        <p className="text-xs font-semibold uppercase text-sub">{p.brand}</p>
        <h3 className="my-1 line-clamp-2 min-h-[42px] text-sm leading-[21px]">
          <Link href={`/${p.slug}`} className="hover:text-main">{p.title}</Link>
        </h3>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-bold text-main">{money(p.price)}</span>
          {off > 0 && <del className="text-xs text-[#878787]">{money(p.compareAtPrice)}</del>}
        </div>
      </div>
    </div>
  );
}

export function ProductGrid({ items, cols = "lg:grid-cols-5" }: { items: Product[]; cols?: string }) {
  if (!items.length) return <p className="rounded bg-[#fff3cd] p-3">Không có sản phẩm nào trong danh mục này.</p>;
  return (
    <div className={`grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 ${cols}`}>
      {items.map((p) => <ProductCard key={p.slug} p={p} />)}
    </div>
  );
}

export function SectionTitle({ title, href, more = "Xem tất cả" }: { title: string; href?: string; more?: string }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-2 text-xl font-bold uppercase md:text-[22px]">
        {href ? <Link href={href} className="hover:text-main">{title}</Link> : title}
        <img src={site.titleIcon} alt="" className="h-5 w-auto" />
      </h2>
      {href && more && <Link href={href} className="shrink-0 text-sm text-sub hover:text-main">{more} ›</Link>}
    </div>
  );
}

export function Breadcrumb({ items }: { items: { title: string; href?: string | null }[] }) {
  return (
    <nav className="bg-[#f6f6f6] py-3 text-sm">
      <ol className="mx-auto flex max-w-[1200px] flex-wrap gap-1 px-4">
        <li><Link href="/" className="hover:text-main">Trang chủ</Link></li>
        {items.map((c, i) => (
          <li key={i} className="flex gap-1">
            <span>/</span>
            {c.href && i < items.length - 1 ? <Link href={c.href} className="hover:text-main">{c.title}</Link> : <span className="text-main">{c.title}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const Container = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-[1200px] px-4 ${className}`}>{children}</div>
);

export function ArticleGrid({ items = articles.slice(0, 4) }: { items?: typeof articles }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((a) => (
        <article key={a.slug} className="overflow-hidden rounded-[10px] bg-white shadow-[0_0_6px_rgba(0,0,0,0.08)]">
          <Link href={`/${a.slug}`} className="block aspect-[4/3] overflow-hidden">
            <img src={a.image ?? ""} alt={a.title} loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
          </Link>
          <div className="p-3">
            <p className="text-xs text-[#878787]">{a.date}</p>
            <h3 className="my-1 line-clamp-2 font-bold"><Link href={`/${a.slug}`} className="hover:text-main">{a.title}</Link></h3>
            <p className="line-clamp-2 text-sm text-[#878787]">{a.excerpt}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
