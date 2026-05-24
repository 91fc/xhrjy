"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data";
import { useState } from "react";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main">
        跳到正文
      </a>
      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <div className="nav-top">
            <Link className="brand" href="/">
              小黄仁学业规划
            </Link>
            <button
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-label="打开导航菜单"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "\u2715" : "\u2630"}
            </button>
          </div>
          <div className={`nav-links${menuOpen ? " open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
