import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "About",
    description: "About page"
};

export default function AboutPage() {
    return (
        <section className="flex-column min-h-svh items-center justify-center">
            <h1>About Page</h1>
            <div>
                <Link href="/">Back to home</Link>
            </div>
            <div>
                <Link href="/dashboard">DashBoard</Link>
            </div>
        </section>
    );
}
