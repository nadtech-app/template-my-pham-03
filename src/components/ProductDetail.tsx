"use client";
import { useState } from "react";
import { discount, money, site, type Product } from "@/lib/data";

export default function ProductDetail({ p }: { p: Product }) {
  const [img, setImg] = useState(0);
  const [variant, setVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState(0);
  const v = p.variants[variant];
  const price = v?.price || p.price;
  const off = discount(p);
  return (
    <>
      <div className="grid gap-6 md:grid-cols-[5fr_7fr] lg:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-[10px] border border-[#ebebeb]">
            <img src={p.images[img]} alt={p.title} className="h-full w-full object-contain" />
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {p.images.map((s, i) => (
              <button key={s} onClick={() => setImg(i)} aria-label={`Ảnh ${i + 1}`}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded border-2 ${i === img ? "border-main" : "border-transparent"}`}>
                <img src={s} alt="" className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-xl font-bold md:text-2xl">{p.title}</h1>
          <p className="my-2 text-sm">
            Thương hiệu: <b className="text-main">{p.brand || "Đang cập nhật"}</b> &nbsp;|&nbsp; Tình trạng: <b className="text-main">Còn hàng</b>
          </p>
          <div className="my-3 flex items-baseline gap-3 rounded-lg bg-[#f5f5f5] p-3">
            <span className="text-2xl font-bold text-main">{money(price)}</span>
            {off > 0 && <del className="text-[#878787]">{money(p.compareAtPrice)}</del>}
            {off > 0 && <span className="rounded bg-[#ff0000] px-2 text-sm font-bold text-white">-{off}%</span>}
          </div>
          {p.gifts.length > 0 && (
            <div className="mb-3 rounded-lg border border-dashed border-main p-3 text-sm">
              <p className="mb-1 font-bold">Các sản phẩm được tặng kèm</p>
              <ul className="list-disc pl-5">{p.gifts.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
          )}
          {p.variants.length > 0 && (
            <div className="mb-3">
              <p className="mb-2 font-semibold">{p.optionName || "Phân loại"}: <span className="font-normal">{v?.title}</span></p>
              <div className="flex flex-wrap gap-2">
                {p.variants.map((x, i) => (
                  <button key={x.title} onClick={() => setVariant(i)} disabled={!x.price}
                    className={`rounded border px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-40 ${i === variant ? "border-main text-main" : "border-[#ebebeb]"}`}>
                    {x.title}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="mb-4 flex items-center gap-3">
            <span className="font-semibold">Số lượng:</span>
            <div className="flex overflow-hidden rounded border border-[#ebebeb]">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3" aria-label="Giảm">−</button>
              <span className="min-w-10 border-x border-[#ebebeb] px-3 py-1 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3" aria-label="Tăng">+</button>
            </div>
          </div>
          <div className="mb-5 grid grid-cols-2 gap-3">
            <a href={`tel:${site.contact.phone}`} className="rounded-full border-2 border-main py-2.5 text-center font-bold text-main">Thêm vào giỏ hàng</a>
            <a href={site.contact.zalo} target="_blank" rel="noreferrer" className="rounded-full bg-main py-2.5 text-center font-bold text-white">Mua ngay</a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {site.policyIcons.map((x) => (
              <div key={x.text} className="flex items-center gap-2 text-sm">
                <img src={x.image} alt="" className="h-8 w-8" />{x.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="my-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {site.coupons.map((c) => (
          <div key={c.code} className="flex gap-3 rounded-[10px] border border-[#ebebeb] p-3">
            <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded bg-main text-white">
              <img src={site.couponIcon} alt="" className="h-6 w-6" />
              <b>{c.value}</b>
            </div>
            <div className="text-sm">
              <p className="font-bold">NHẬP MÃ: {c.code}</p>
              <p className="text-[#878787]">{c.desc}</p>
              <button onClick={() => navigator.clipboard?.writeText(c.code)} className="mt-1 rounded-full bg-sub px-3 text-xs text-white">Sao chép mã</button>
            </div>
          </div>
        ))}
      </div>

      {p.tabs.length > 0 && (
        <div className="rounded-[10px] border border-[#ebebeb]">
          <div className="flex flex-wrap border-b border-[#ebebeb]">
            {p.tabs.map((t, i) => (
              <button key={t.title} onClick={() => setTab(i)}
                className={`px-4 py-3 font-bold ${i === tab ? "border-b-2 border-main text-main" : ""}`}>
                {t.title}
              </button>
            ))}
          </div>
          <div className="rte p-4" dangerouslySetInnerHTML={{ __html: p.tabs[tab].html }} />
        </div>
      )}
    </>
  );
}
