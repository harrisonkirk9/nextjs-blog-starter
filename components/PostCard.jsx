export default function PostCard({ post }) {
  return (
    <article>
      <h3>{post.title}</h3>
      <a href={`/posts/${post.slug}`}>Read more</a>
    </article>
  );
}
