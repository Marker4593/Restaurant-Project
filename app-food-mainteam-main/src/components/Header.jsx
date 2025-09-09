import { Link, useLocation } from "react-router-dom";
import { useCart } from "../contexts/CartContext.jsx";
export default function Header() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);
  const location = useLocation();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">QuickBite</Link>
        <nav className="nav">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
        
          <Link to="/manage"
            className={location.pathname === "/manage" ? "active" : ""}>
              Manage
              </Link>
          <Link to="/create"
            className={location.pathname === "/create" ? "active" : ""}>
            Create
          </Link>
          <Link to="/order"
            className={location.pathname === "/order" ? "active" : ""}>
            order
          </Link>
        </nav>
      </div>
    </header>
    
  );
}
<Link
  to="/api-test"
  className={location.pathname === "/api-test" ? "active" : ""}
>
  API Test
</Link>
