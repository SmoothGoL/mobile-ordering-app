import headerImage from "../assets/images/header.png";
import { NavLink } from "react-router-dom";

type HeaderProps = {
  numberOfItems: number;
};

type activeStylesParams = {
  isActive: boolean;
};

function activeStyles({ isActive }: activeStylesParams) {
  return isActive
    ? {
        backgroundColor: "white",
        color: "black",
        borderRadius: "6px",
        fontWeight: "bold",
      }
    : null;
}

export default function Header({ numberOfItems }: HeaderProps) {
  return (
    <header>
      <img
        className="header-img"
        src={headerImage}
        alt="Jimmy's Diner - The best burgers and pizzas in town."
      />
      <nav>
        <NavLink to="." end style={activeStyles}>
          Home / Cart ({numberOfItems})
        </NavLink>
        <NavLink to="/account" style={activeStyles}>
          Account
        </NavLink>
      </nav>
    </header>
  );
}
