import Link from "next/link";

const footerLinks = [{ href: "/projects", label: "프로젝트" }];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-12 px-6 text-slate-400">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="/" className="text-lg font-bold text-white">
            산업보안 13조<span className="text-indigo-400">.</span>
          </Link>
          <ul className="flex gap-8">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm md:text-left">
          <p>© {year} 산업보안 13조. All rights reserved.</p>
          <p className="mt-1">학과 프로젝트 페이지 (임시 문구)</p>
        </div>
      </div>
    </footer>
  );
}
