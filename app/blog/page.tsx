import Link from "next/link";

interface Post {
    id: number | string;
    title: string;
    author: string;
}

export default async function Page() {
    const data = await fetch("https://api.vercel.app/blog");
    const posts: Post[] = await data.json();
    return (
        <>
            <h1>Blog</h1>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link href={`/blog/${post.author}`}>{post.title}</Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
