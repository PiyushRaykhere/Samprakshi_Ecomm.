import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, CheckCircle } from "lucide-react";
import { getUser } from "../services/auth";
import {
  getCart,
  updateQuantity,
  removeFromCart,
  clearCart
} from "../services/cart";

function MyCart() {
  const [user, setUser] = useState(getUser());
  const [cart, setCart] = useState(getCart());
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    const updateCart = () => setCart(getCart());
    const updateUser = () => setUser(getUser());

    window.addEventListener("cartChanged", updateCart);
    window.addEventListener("authChanged", updateUser);

    return () => {
      window.removeEventListener("cartChanged", updateCart);
      window.removeEventListener("authChanged", updateUser);
    };
  }, []);

  if (user?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  const handleCheckout = () => {
    setCart(clearCart());
    setOrderSuccess(true);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-[calc(100vh-80px)] bg-cream px-5 md:px-10 py-12">
      <div className="max-w-5xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-orange text-xs font-bold tracking-[0.2em] uppercase">
              Your selection
            </p>
            <h1 className="text-4xl font-bold mt-2">My Cart.</h1>
          </div>

          {cart.length > 0 && (
            <button
              onClick={() => setCart(clearCart())}
              className="text-sm font-semibold text-muted hover:text-red-600 transition self-start sm:self-auto"
            >
              Clear Cart
            </button>
          )}
        </div>

        {orderSuccess ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-black/5">
            {/* <CheckCircle size={42} className="mx-auto text-orange" /> */}
            <h2 className="text-2xl font-bold mt-4">Your order is successful!</h2>
            <p className="text-muted text-sm mt-2">
              Thank you for shopping with us.
            </p>
            <Link
              to="/"
              className="dark-button inline-flex items-center gap-2 mt-6"
            >
              Explore Products <ArrowRight size={18} />
            </Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-black/5">
            <ShoppingBag size={40} className="mx-auto text-muted" />
            <h2 className="text-xl font-bold mt-4">Your cart is empty</h2>
            <p className="text-muted text-sm mt-2">
              Add some products to see them here.
            </p>
            <Link
              to="/"
              className="dark-button inline-flex items-center gap-2 mt-6"
            >
              Explore Products <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl p-5 border border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover bg-[#EFECE5]"
                  />

                  <div>
                    <p className="text-xs text-muted">{item.category}</p>
                    <h3 className="font-semibold text-base mt-0.5">
                      {item.name}
                    </h3>
                    <p className="font-bold text-sm mt-1">
                      ₹{item.price?.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5">
                  <div className="flex items-center gap-2 bg-cream rounded-lg p-1">
                    <button
                      onClick={() =>
                        setCart(updateQuantity(item._id, item.quantity - 1))
                      }
                      className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-white transition"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="w-6 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        setCart(updateQuantity(item._id, item.quantity + 1))
                      }
                      className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-white transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <p className="font-bold whitespace-nowrap">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>

                  <button
                    onClick={() => setCart(removeFromCart(item._id))}
                    className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}

            <div className="bg-white rounded-2xl p-6 border border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
              <div>
                <p className="text-sm text-muted">
                  Total ({totalItems} {totalItems === 1 ? "item" : "items"})
                </p>
                <p className="text-2xl font-bold mt-1">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="dark-button inline-flex items-center justify-center gap-2"
              >
                Checkout <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default MyCart;

