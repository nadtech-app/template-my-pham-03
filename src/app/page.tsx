import Link from "next/link";
import ProductTabs from "@/components/ProductTabs";
import { ArticleGrid, Container, ProductGrid, SectionTitle } from "@/components/ui-parts";
import { findProduct, home, products, site } from "@/lib/data";

const Banner = ({ b, className = "" }: { b: { href: string; image: string }; className?: string }) => (
  <Link href={b.href} className={`block overflow-hidden rounded-[10px] ${className}`}>
    <img src={b.image} alt="Banner" loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
  </Link>
);

function TabSection({ id, href }: { id: keyof typeof home.tabs; href: string }) {
  const t = home.tabs[id];
  return (
    <Container className="mb-10">
      <SectionTitle title={t.title} href={href} />
      <div className={t.banner ? "grid gap-4 lg:grid-cols-[280px_1fr]" : ""}>
        {t.banner && <Banner b={{ href: "/collections/all", image: t.banner }} className="hidden lg:block" />}
        <ProductTabs tabs={t.tabs} items={products} />
      </div>
    </Container>
  );
}

export default function Home() {
  return (
    <>
      <Container className="my-5 grid gap-3 lg:grid-cols-[2fr_1fr]">
        <div className="flex snap-x snap-mandatory overflow-x-auto rounded-[10px]">
          {home.slider.map((s) => <Banner key={s.image} b={s} className="w-full shrink-0 snap-start" />)}
        </div>
        <div className="hidden grid-rows-2 gap-3 lg:grid">
          {home.sliderRight.map((s) => <Banner key={s.image} b={s} />)}
        </div>
      </Container>

      <Container className="mb-10">
        <SectionTitle title="Danh mục hot" href="/collections/all" more="" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {home.categories.map((c) => (
            <div key={c.href} className="rounded-[10px] bg-[#f5f5f5] p-3">
              <Link href={c.href} className="block overflow-hidden rounded-lg">
                <img src={c.image} alt={c.title} loading="lazy" className="w-full" />
              </Link>
              <Link href={c.href} className="mt-2 block font-bold hover:text-main">{c.title}</Link>
              <p className="text-xs text-[#878787]">({c.count} sản phẩm)</p>
              <div className="mt-2 grid grid-cols-4 gap-1">
                {c.products.map((p) => (
                  <Link key={p.slug} href={findProduct(p.slug) ? `/${p.slug}` : c.href} className="rounded bg-white p-0.5">
                    <img src={p.image} alt="" loading="lazy" className="aspect-square w-full object-contain" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>

      <Container className="mb-10">
        <div className="rounded-[10px] bg-gradient-to-r from-top/60 to-top2/60 p-4">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <Link href="/collections/all"><img src={site.flashIcon} alt="Flash sale" className="h-10 w-auto" /></Link>
            <span className="font-semibold text-white">Thời gian khuyến mãi</span>
            <Link href="/collections/all" className="text-sm font-bold text-[#ffe645]">Xem tất cả ›</Link>
          </div>
          <ProductGrid items={products.slice(0, 5)} />
        </div>
      </Container>

      <Container className="mb-10">
        <SectionTitle title="Top sản phẩm bán chạy" href="/top-ban-chay" />
        <ProductGrid items={products.slice(5, 10)} />
      </Container>

      <Container className="mb-10 text-center">
        <SectionTitle title="Tìm kiếm nhiều nhất" />
        <div className="flex flex-wrap justify-center gap-2">
          {home.mostSearch.map((t) => (
            <Link key={t.href} href={t.href} className="rounded-full bg-[#f5f5f5] px-4 py-1.5 hover:bg-main hover:text-white">{t.title}</Link>
          ))}
        </div>
      </Container>

      <Container className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-3">
        {home.sixBanners.map((b) => <Banner key={b.image} b={b} />)}
      </Container>

      <TabSection id="section_product_tab" href="/collections/all" />

      <Container className="mb-10 grid gap-3 md:grid-cols-3">
        {home.threeBanners.map((b) => <Banner key={b.image} b={b} />)}
      </Container>

      <TabSection id="section_product_tab_2" href="/cham-soc-co-the" />

      <section className="mb-10 bg-cover bg-center py-10" style={{ backgroundImage: `url(${home.quote.background})` }}>
        <Container className="lg:pl-[40%]">
          <div className="mb-5 text-center lg:text-left">
            <h2 className="text-2xl font-bold uppercase text-sub">{home.quote.title}</h2>
            <p className="mt-1 italic">{home.quote.text}</p>
            <img src={site.titleIcon2} alt="" className="mt-2 inline-block h-5 w-auto" />
          </div>
          <ProductGrid items={products.slice(2, 8)} cols="lg:grid-cols-3" />
        </Container>
      </section>

      <TabSection id="section_product_tab_3" href="/collections/all" />

      <Container className="mb-10">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {home.videos.map((v, i) => (
            <div key={v} className="relative overflow-hidden rounded-[10px]">
              <img src={v} alt={`Video review ${i + 1}`} loading="lazy" className="w-full" />
              {i === 0 && <span className="absolute bottom-3 left-3 rounded bg-black/50 px-2 py-1 text-sm font-bold text-white">VIDEO REVIEW @dinobeauté</span>}
            </div>
          ))}
        </div>
      </Container>

      <Container className="mb-10">
        <SectionTitle title="Blog làm đẹp" href="/tin-tuc" />
        <div className="mb-4 flex flex-wrap gap-2">
          {home.blogTabs.map((t, i) => (
            <span key={t} className={`rounded-full border px-4 py-1.5 text-sm ${i === 0 ? "border-main bg-main text-white" : "border-[#ebebeb]"}`}>{t}</span>
          ))}
        </div>
        <ArticleGrid />
      </Container>
    </>
  );
}
