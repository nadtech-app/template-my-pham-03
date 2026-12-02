import { StatCount } from "@/components/stat-count";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { ArticleGrid, Breadcrumb, Container, ProductGrid, SectionTitle } from "@/components/ui-parts";
import {
  articles, collections, findArticle, findCollection, findPage, findProduct, pages, products, productsOf, site,
} from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = [
    ...products.map((p) => p.slug),
    ...collections.map((c) => c.slug).filter((s) => !s.includes("/")),
    ...articles.map((a) => a.slug),
    ...pages.map((p) => p.slug),
    "tin-tuc",
  ];
  return [...new Set(slugs)].map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const title =
    findProduct(slug)?.title ?? findArticle(slug)?.title ?? findCollection(slug)?.title ?? findPage(slug)?.title ??
    (slug === "tin-tuc" ? "Tin tức" : undefined);
  return { title };
}

const Banners = ({ images }: { images: string[] }) => (
  <div className="mb-6 grid grid-cols-3 gap-3">
    {images.map((s) => <img key={s} src={s} alt="Banner" className="w-full rounded-[10px]" />)}
  </div>
);

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;

  const product = findProduct(slug);
  if (product) {
    const related = products.filter((p) => p.slug !== slug).slice(0, 5);
    return (
      <>
        <Breadcrumb items={[...(product.collection ? [product.collection] : []), { title: product.title }]} />
        <Container className="py-6">
          <ProductDetail p={product} />
          <div className="mt-10">
            <SectionTitle title="Sản phẩm liên quan" href={product.collection?.href ?? "/collections/all"} />
            <ProductGrid items={related} />
          </div>
        </Container>
      </>
    );
  }

  const article = findArticle(slug);
  if (article) {
    return (
      <>
        <Breadcrumb items={[{ title: "Tin tức", href: "/tin-tuc" }, { title: article.title }]} />
        <Container className="grid gap-8 py-6 lg:grid-cols-[1fr_300px]">
          <article>
            <h1 className="mb-2 text-2xl font-bold">{article.title}</h1>
            <p className="mb-4 text-sm text-[#878787]">{article.date} · {article.author}</p>
            <div className="rte" dangerouslySetInnerHTML={{ __html: article.html }} />
          </article>
          <aside>
            <h2 className="mb-3 font-bold uppercase">Bài viết mới nhất</h2>
            <ul className="space-y-3">
              {articles.filter((a) => a.slug !== slug).slice(0, 6).map((a) => (
                <li key={a.slug}>
                  <a href={`/${a.slug}`} className="flex gap-3 hover:text-main">
                    <img src={a.image ?? ""} alt="" className="h-16 w-20 shrink-0 rounded object-cover" />
                    <span className="line-clamp-3 text-sm">{a.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </>
    );
  }

  if (slug === "tin-tuc") {
    return (
      <>
        <Breadcrumb items={[{ title: "Tin tức" }]} />
        <Container className="py-6">
          <Banners images={site.blogBanners} />
          <h1 className="mb-5 text-2xl font-bold">Tin tức</h1>
          <ArticleGrid items={articles} />
        </Container>
      </>
    );
  }

  const collection = findCollection(slug);
  if (collection) {
    return (
      <>
        <Breadcrumb items={[{ title: collection.title }]} />
        <Container className="py-6">
          <Banners images={site.collectionBanners} />
          <h1 className="mb-5 text-2xl font-bold">{collection.title}</h1>
          <ProductGrid items={productsOf(collection.products)} />
        </Container>
      </>
    );
  }

  const page = findPage(slug);
  if (!page) notFound();
  const c = site.contact;
  return (
    <>
      <Breadcrumb items={[{ title: page.title }]} />
      <Container className="py-6">
        <h1 className="mb-5 text-2xl font-bold">{page.title}</h1>
        {slug === "lien-he" && (
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-2">
              <h2 className="text-xl font-bold">Nơi giải đáp toàn bộ mọi thắc mắc của bạn?</h2>
              <p>{site.slogan}</p>
              <p><b>Địa chỉ:</b> {c.address}</p>
              <p><b>Hotline:</b> <a href={`tel:${c.phone}`} className="text-main">{c.phoneDisplay}</a></p>
              <p><b>Email:</b> <a href={`mailto:${c.email}`} className="text-main">{c.email}</a></p>
              <p><b>Zalo:</b> <a href={c.zalo} className="text-main">{c.zalo}</a></p>
            </div>
            <form action={`mailto:${c.email}`} method="post" encType="text/plain" className="space-y-3">
              <h2 className="text-xl font-bold">Liên hệ với chúng tôi</h2>
              {["Họ và tên", "Email", "Điện thoại"].map((f) => (
                <input key={f} name={f} placeholder={f} aria-label={f} required className="w-full rounded border border-[#ebebeb] px-4 py-2" />
              ))}
              <textarea name="Nội dung" placeholder="Nội dung" aria-label="Nội dung" rows={5} className="w-full rounded border border-[#ebebeb] px-4 py-2" />
              <button className="rounded-full bg-main px-6 py-2.5 font-bold text-white">Gửi thông tin</button>
            </form>
          </div>
        )}
        {slug === "he-thong-cua-hang" && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {site.storeStats.map((x) => (
              <div key={x.label} className="flex items-center justify-between rounded-[10px] bg-[#f5f5f5] p-4">
                <div><p className="text-2xl font-bold text-main"><StatCount value={x.value} /></p><p>{x.label}</p></div>
                <img src={x.icon} alt="" className="h-12 w-12" />
              </div>
            ))}
          </div>
        )}
        {page.html && <div className="rte" dangerouslySetInnerHTML={{ __html: page.html }} />}
      </Container>
    </>
  );
}
