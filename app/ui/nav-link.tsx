"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export function NavLinks() {
    const pathname = usePathname();

    return (
        <nav className="w-32 h-full bg-green-50 flex flex-col gap-2 p-3">
            <Link className={`link ${pathname === "/" ? "active" : ""}`} href="/">
                Home
            </Link>
            <Link className={`link ${pathname === "/about" ? "active" : ""}`} href="/about">
                About
            </Link>
            <Link className={`link ${pathname === "/dashboard" ? "active" : ""}`} href="/dashboard">
                Dashboard
            </Link>
        </nav>
    );
}
