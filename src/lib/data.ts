import site from "@/data/site.json";
import home from "@/data/home.json";
import products from "@/data/products.json";
import collections from "@/data/collections.json";
import articles from "@/data/articles.json";
import pages from "@/data/pages.json";

export { site, home, products, collections, articles, pages };

export type Product = (typeof products)[number];
export type Article = (typeof articles)[number];
export type NavItem = (typeof site.nav)[number];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const findCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const findArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const findPage = (slug: string) => pages.find((p) => p.slug === slug);

export const productsOf = (slugs: string[]) =>
  slugs.map(findProduct).filter((p): p is Product => Boolean(p));

export const money = (n: number | null | undefined) =>
  n ? n.toLocaleString("vi-VN").replaceAll(",", ".") + "₫" : "Liên hệ";

export const discount = (p: Product) =>
  p.price && p.compareAtPrice && p.compareAtPrice > p.price
    ? Math.round((1 - p.price / p.compareAtPrice) * 100)
    : 0;
