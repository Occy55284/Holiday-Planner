"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import SignOutButton from "./SignOutButton";
import NotificationBell from "./NotificationBell";

type NavLink = { href: string; label: string };

// The links in the top bar. The page you're on is highlighted. When there are too many
// links for a phone (managers and the administrator), they sit behind a "Menu" button.
export default function HeaderNav({ links }: { links: NavLink[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const collapses = links.length > 2;
  const isHere = (href: string) => path === href || path.startsWith(`${href}/`);

  // Menu contents are hidden with CSS, not removed, so the light/dark setting still loads.
  const shown = open ? "flex" : "hidden";
  // Staff have two links, which get their own row on a phone. Longer lists go in the menu.
  const linksCls = collapses
    ? `${shown} order-last w-full flex-col gap-1 border-t border-white/20 py-2 lg:order-none lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:border-0 lg:py-0`
    : "order-last flex w-full gap-1 sm:order-none sm:ml-auto sm:w-auto";
  const toolsCls = collapses
    ? `${shown} order-last w-full items-center gap-1 pb-2 lg:flex lg:w-auto lg:pb-0`
    : "flex items-center gap-1";

  return (
    <nav aria-label="Main" className="contents">
      <div className={linksCls}>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            aria-current={isHere(l.href) ? "page" : undefined}
            className={`rounded-md px-3 py-3 text-sm focus-visible:outline-2 focus-visible:outline-white ${
              isHere(l.href) ? "bg-white/20 font-semibold" : "hover:bg-white/10"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div className={`ml-auto flex items-center gap-1 ${collapses ? "lg:ml-0" : "sm:ml-0"}`}>
        <NotificationBell />
        {collapses && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="flex h-11 items-center gap-1 rounded-md border border-white/30 px-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white lg:hidden"
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            Menu
          </button>
        )}
      </div>
      <div className={toolsCls}>
        <ThemeToggle />
        <SignOutButton />
      </div>
    </nav>
  );
}
