import { Outlet } from "react-router-dom";
import Header from "./Header";
import type { Cart } from "../hooks/useCart";

type MainLayoutProps = {
  cart: Cart;
};

export default function MainLayout({ cart }: MainLayoutProps) {
  return (
    <>
      <Header numberOfItems={cart.numberOfItems} />
      <Outlet />
    </>
  );
}
