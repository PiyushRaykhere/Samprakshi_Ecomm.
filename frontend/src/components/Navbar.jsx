import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, ShoppingCart, Menu, X, ArrowUpRight } from "lucide-react";
import { getUser, logout } from "../services/auth";
import { getCart } from "../services/cart";

function Navbar() {
  const [user, setUser] = useState(getUser());
  const [cartCount, setCartCount] = useState(() =>
    getCart().reduce((sum, item) => sum + item.quantity, 0)
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => setUser(getUser());
    const updateCart = () =>
      setCartCount(getCart().reduce((sum, item) => sum + item.quantity, 0));

    window.addEventListener("authChanged", updateUser);
    window.addEventListener("cartChanged", updateCart);

    return () => {
      window.removeEventListener("authChanged", updateUser);
      window.removeEventListener("cartChanged", updateCart);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate("/");
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          {/* <div className="bg-ink text-white p-2 rounded-lg">
            {/* <ShoppingBag size={20} /> 
          </div> */}
          <span className="text-2xl font-bold tracking-tight">
            SAM<span className="text-orange">PRAKSHI</span>.
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-muted">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <a href="/#shop" className="hover:text-black transition">Shop</a>
          <a href="/#about" className="hover:text-black transition">About</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user && user.role !== "admin" && (
            <Link to="/cart" className="nav-button flex items-center gap-2">
              <ShoppingCart size={16} />
              My Cart
              {cartCount > 0 && (
                <span className="bg-orange text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          {user ? (
            <>
              {user.role === "admin" && (
                <Link to="/admin" className="nav-button">
                  Dashboard
                </Link>
              )}

              <span className="text-sm font-medium">
                Hi, {user.name.split(" ")[0]}
              </span>

              <button onClick={handleLogout} className="dark-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold px-4 py-2">
                Login
              </Link>

              <Link to="/signup" className="dark-button flex items-center gap-2">
                Get Started <ArrowUpRight size={16} />
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-black/10 p-6 flex flex-col gap-5">
          <Link onClick={() => setMenuOpen(false)} to="/">Home</Link>
          <a href="/#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          {user && user.role !== "admin" && (
            <Link onClick={() => setMenuOpen(false)} to="/cart">
              My Cart {cartCount > 0 ? `(${cartCount})` : ""}
            </Link>
          )}

          {user ? (
            <>
              {user.role === "admin" && (
                <Link to="/admin" onClick={() => setMenuOpen(false)}>
                  Dashboard
                </Link>
              )}
              <button onClick={handleLogout} className="text-left">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;