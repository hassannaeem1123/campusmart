import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { NavLink } from "@/components/nav-link";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/listings", label: "Browse" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4" aria-label="Main">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <ShoppingBag className="h-5 w-5 text-primary" aria-hidden />
          CampusMart
        </Link>
        <ul className="hidden gap-4 text-sm sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <NavLink href={l.href}>{l.label}</NavLink>
            </li>
          ))}
        </ul>
        <div className="ml-auto">
          <Link href="/sell" className={buttonVariants({ size: "sm" })}>
            + Sell
          </Link>
        </div>
      </nav>
    </header>
  );
}