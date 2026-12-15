import Home from "./components/Home";
import { useCart } from "./hooks/useCart";
import { menuArray } from "./assets/data";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import AboutPage from "./components/AboutPage";

export default function App() {
  const cart = useCart(menuArray);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout cart={cart} />}>
          <Route index element={<Home cart={cart} />} />
          <Route path="about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
