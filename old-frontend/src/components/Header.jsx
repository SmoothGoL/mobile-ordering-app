import headerImage from "../assets/images/header.png";

export default function Header({ numberOfItems }) {
  return (
    <header>
      <img
        className="header-img"
        src={headerImage}
        alt="Jimmy's Diner - The best burgers and pizzas in town."
      />
      <nav>
        <a href="/">Home / Cart ({numberOfItems})</a>
        <a href="/account">Account</a>
      </nav>
    </header>
  );
}
