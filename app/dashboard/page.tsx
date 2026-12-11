"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function DashboardPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const name = searchParams.get("name");
    console.log(name);

    function updateSorting(sortOrder: string) {
        const params = new URLSearchParams(searchParams.toString());
        params.set("sort", sortOrder);
        window.history.pushState(null, "", `?${params.toString()}`);
    }

    return (
        <section>
            <h1>Dashboard Page</h1>
            <button
                type="button"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={() => router.push("/about")}
            >
                About
            </button>
            <br />
            <br />

            <button
                type="button"
                className="bg-blue-500 text-whige py-2 px-4 rounded"
                onClick={() => updateSorting("asc")}
            >
                Sort Ascending
            </button>
            <br />
            <br />
            <button
                type="button"
                className="bg-blue-500 text-white px-4 py-2 rounded"
                onClick={() => updateSorting("desc")}
            >
                Sort Descending
            </button>
        </section>
    );
}
