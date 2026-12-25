export default function Layout({ children }) {
  return (
    <>
      <header><nav>My Blog</nav></header>
      <main>{children}</main>
      <footer>© 2026</footer>
    </>
  );
}
