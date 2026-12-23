import { posts } from "../lib/posts";
export default function Home() {
  return (
    <ul>
      {posts.map((p) => <li key={p.slug}><a href={`/posts/${p.slug}`}>{p.title}</a></li>)}
    </ul>
  );
}
