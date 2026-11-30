import Link from "next/link";
import { site, type NavItem } from "@/lib/data";

function Dropdown({ item }: { item: NavItem }) {
  if (!item.children.length) return null;
  const mega = item.children.some((c) => c.children.length);
  if (!mega)
    return (
      <ul className="invisible absolute left-0 top-full z-30 min-w-56 rounded-b-lg bg-white py-2 text-ink opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
        {item.children.map((c) => (
          <li key={c.href + c.title}>
            <Link href={c.href} className="block px-4 py-1.5 leading-6 hover:text-main">
              {c.title}
            </Link>
          </li>
        ))}
      </ul>
    );
  const banner = "banner" in item ? (item.banner as string | null) : null;
  return (
    <div className="invisible absolute left-0 right-0 top-full z-30 rounded-b-lg bg-white p-6 text-ink opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
      <div className="flex gap-6">
        <div className="grid flex-1 grid-cols-3 gap-6">
          {item.children.map((g) => (
            <div key={g.href + g.title}>
              <Link href={g.href} className="mb-2 block font-bold uppercase leading-6 hover:text-main">
                {g.title}
              </Link>
              <ul>
                {g.children.map((c, i) => (
                  <li key={c.href + i}>
                    <Link href={c.href} className="block py-0.5 leading-6 hover:text-main">
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {banner && (
          <Link href="/collections/all" className="hidden w-64 shrink-0 lg:block">
            <img src={banner} alt="Banner" className="w-full rounded-lg" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="overflow-hidden bg-top py-1.5 text-sm font-semibold text-white">
        <div className="marquee flex w-max gap-24 whitespace-nowrap">
          {[...site.topbar, ...site.topbar, ...site.topbar, ...site.topbar].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 py-3">
        <Link href="/" className="shrink-0">
          <img src={site.logo} alt={site.name} className="h-10 w-auto md:h-12" />
        </Link>
        <form action="/collections/all" className="relative hidden flex-1 md:block">
          <input
            name="q"
            placeholder="Bạn muốn tìm gì..."
            aria-label="Tìm kiếm"
            className="h-10 w-full rounded-full border border-main px-5 pr-12 outline-none"
          />
          <button className="absolute right-1 top-1 h-8 rounded-full bg-main px-4 text-white" aria-label="Tìm kiếm">
            ⌕
          </button>
        </form>
        <nav className="ml-auto hidden items-center gap-4 xl:flex">
          {site.quickLinks.map((q) => (
            <Link key={q.href} href={q.href} className="flex items-center gap-1.5 text-[13px] hover:text-main">
              <img src={q.icon} alt="" className="h-6 w-6" />
              {q.title}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 xl:ml-4">
          <Link href="/san-pham-yeu-thich" className="text-sm hover:text-main">
            ♡ Yêu thích
          </Link>
          <span className="rounded-full bg-main px-3 py-1.5 text-sm text-white">Giỏ hàng (0)</span>
        </div>
      </div>

      <div className="bg-main text-white">
        <div className="relative mx-auto hidden max-w-[1200px] items-center px-4 lg:flex">
          <span className="mr-4 rounded-t bg-sub px-4 py-2.5 font-bold">☰ Danh mục sản phẩm</span>
          <ul className="flex flex-wrap">
            {site.nav.map((item) => (
              <li key={item.href} className={`group ${item.children.some((c) => c.children.length) ? "" : "relative"}`}>
                <Link href={item.href} className="flex items-center gap-1 px-3 py-2.5 font-semibold hover:text-[#ffe645]">
                  {item.title === "Khuyến mãi HOT" && <img src={site.hotIcon} alt="" className="h-4 w-4" />}
                  {item.title}
                </Link>
                <Dropdown item={item} />
              </li>
            ))}
          </ul>
        </div>
        <details className="px-4 py-2 lg:hidden">
          <summary className="cursor-pointer font-bold">☰ Danh mục sản phẩm</summary>
          <ul className="py-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-1.5 font-semibold">
                  {item.title}
                </Link>
                {item.children.length > 0 && (
                  <ul className="pl-4 text-sm">
                    {item.children.map((c) => (
                      <li key={c.href + c.title}>
                        <Link href={c.href} className="block py-1">
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </header>
  );
}
