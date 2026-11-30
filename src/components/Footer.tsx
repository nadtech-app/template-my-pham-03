import Link from "next/link";
import { site } from "@/lib/data";

const c = site.contact;
const socials = [
  { label: "Facebook", href: c.facebook, text: "f" },
  { label: "Zalo", href: c.zalo, text: "Z" },
  { label: "Website", href: c.website, text: "W" },
  { label: "Email", href: `mailto:${c.email}`, text: "@" },
];

export default function Footer() {
  return (
    <footer className="mt-10 bg-[#f5f5f5]">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="relative -top-6 flex flex-col items-center gap-4 rounded-[10px] bg-gradient-to-r from-top2 to-top/80 p-5 md:flex-row">
          <img src={site.newsletterIcon} alt="" className="h-12 w-12" />
          <div className="flex-1 text-white">
            <h2 className="text-[22px] font-semibold uppercase">Đăng ký nhận tin từ {site.brand}</h2>
            <p>Nhận thông tin sản phẩm mới nhất và các chương trình khuyến mãi.</p>
          </div>
          <form className="flex w-full max-w-md overflow-hidden rounded-full bg-white">
            <input type="email" placeholder="Nhập địa chỉ email" aria-label="Email" className="flex-1 px-5 py-2.5 outline-none" />
            <button type="button" className="bg-sub px-6 font-semibold text-white">
              Đăng ký
            </button>
          </form>
        </div>

        <div className="grid gap-8 pb-6 pt-2 md:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_1fr]">
          <div>
            <img src={site.logo} alt={site.name} className="mb-3 h-12 w-auto" />
            <p className="mb-4">{site.slogan}</p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-main font-bold text-white hover:bg-sub">
                  {s.text}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-3 text-base font-bold uppercase">Thông tin liên hệ</h4>
            <p className="mb-2"><b>Địa chỉ:</b> {c.address}</p>
            <p className="mb-2"><b>Điện thoại:</b> <a href={`tel:${c.phone}`} className="hover:text-main">{c.phoneDisplay}</a></p>
            <p><b>Email:</b> <a href={`mailto:${c.email}`} className="hover:text-main">{c.email}</a></p>
          </div>
          {site.footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-base font-bold uppercase">{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-1 hover:text-main">{l.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[#e5e5e5]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 py-4 md:flex-row">
          <span>© Bản quyền thuộc về {site.name}</span>
          <img src={site.payment} alt="Phương thức thanh toán" className="h-8 w-auto" />
        </div>
      </div>
      <div className="bg-sub py-2 text-center text-sm text-white"><a href="https://nadtech.app/">Design &amp; development by NAD</a> · <a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></div>
    </footer>
  );
}
