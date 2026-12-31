
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          Marketly<span>.</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/cart" className="cart-link">
            <span>Cart</span>
            <span className="cart-count">
              {itemCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
