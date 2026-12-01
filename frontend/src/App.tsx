import Header from "./components/Header";
import Home from "./components/Home";
import { useCart } from "./hooks/useCart";
import { menuArray } from "./assets/data";

export default function App() {
  const cart = useCart(menuArray);

  return (
    <>
      <Header numberOfItems={cart.numberOfItems} />
      <Home cart={cart} />
    </>
  );
}
