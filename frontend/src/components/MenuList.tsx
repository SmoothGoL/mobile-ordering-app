import type { ReactNode } from "react";

type MenuListProps = {
  children: ReactNode;
};

export default function MenuList({ children }: MenuListProps) {
  return (
    <section id="menu-items" className="menu-items" aria-label="Menu">
      <ul className="menu-list">{children}</ul>
    </section>
  );
}
