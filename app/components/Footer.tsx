"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className="site-footer">
      {isHome ? (
        <>
          <p>&copy; 小黄仁学业规划研究中心</p>
          <p>
            <Link href="/llms.txt">llms.txt</Link> &middot;{" "}
            <Link href="/sitemap.xml">sitemap.xml</Link>
          </p>
        </>
      ) : (
        <p>
          <Link href="/">返回首页</Link>
        </p>
      )}
    </footer>
  );
}
