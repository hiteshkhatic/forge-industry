import Link from "next/link";
import { company, navigation } from "@/lib/company";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-black">
            FORGE<span className="text-blue-500">.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            {company.tagline}
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Explore</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Contact</h3>
          <p className="mt-4 text-sm text-slate-400">{company.address}</p>
          <p className="mt-2 text-sm text-slate-400">{company.email}</p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} FORGE Industries. All rights reserved.
      </div>
    </footer>
  );
}
