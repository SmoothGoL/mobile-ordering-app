export default function MenuList({ children }) {
  return (
    <section id="menu-items" className="menu-items" aria-label="Menu">
      <ul className="menu-list">{children}</ul>
    </section>
  );
}
