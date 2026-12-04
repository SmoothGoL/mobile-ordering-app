import headerImage from "../assets/images/header.png";

type HeaderProps = {
  numberOfItems: number;
};

export default function Header({ numberOfItems }: HeaderProps) {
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
