import type { Metadata } from "next";
import { Breadcrumb, Container, ProductGrid } from "@/components/ui-parts";
import { products, site } from "@/lib/data";

export const metadata: Metadata = { title: "Tất cả sản phẩm" };

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default async function AllProducts({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim();
  const items = q ? products.filter((p) => norm(`${p.title} ${p.brand}`).includes(norm(q))) : products;
  return (
    <>
      <Breadcrumb items={[{ title: "Tất cả sản phẩm" }]} />
      <Container className="py-6">
        <div className="mb-6 grid grid-cols-3 gap-3">
          {site.collectionBanners.map((s) => <img key={s} src={s} alt="Banner" className="w-full rounded-[10px]" />)}
        </div>
        <h1 className="mb-5 text-2xl font-bold">{q ? `Kết quả tìm kiếm: “${q}”` : "Tất cả sản phẩm"}</h1>
        <ProductGrid items={items} />
      </Container>
    </>
  );
}
