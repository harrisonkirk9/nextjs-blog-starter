**Commit:** `docs: add interfaces notes`

---

### 11. nextjs-blog-starter
**ফাইল:** `pages/posts/[slug].js`
```jsx
import { useRouter } from "next/router";
export default function Post() {
  const { query } = useRouter();
  return <h1>Post: {query.slug}</h1>;
}
