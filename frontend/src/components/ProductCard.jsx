import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ShoppingCart, Check } from "lucide-react";
import { getUser } from "../services/auth";
import { addToCart } from "../services/cart";

function ProductCard({ product, index }) {
  const [added, setAdded] = useState(false);
  const [user, setUser] = useState(getUser());
  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => setUser(getUser());
    window.addEventListener("authChanged", updateUser);
    return () => window.removeEventListener("authChanged", updateUser);
  }, []);

  const handleAddToCart = () => {
    const currentUser = getUser();
    const token = localStorage.getItem("token");

    if (!currentUser || !token) {
      navigate("/login");
      return;
    }

    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group"
    >
      <div className="relative bg-[#EFECE5] rounded-2xl overflow-hidden aspect-[4/5]">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-semibold">
          {product.category}
        </div>

        <div className="absolute bottom-4 right-4">
          <button className="bg-white w-11 h-11 rounded-full flex items-center justify-center hover:bg-ink hover:text-white transition duration-300">
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start mt-4 gap-3">
        <div>
          <h3 className="font-semibold text-base group-hover:text-orange transition">
            {product.name}
          </h3>
          {/* <p className="text-sm text-muted mt-1">
            {product.description}
          </p> */}
        </div>

        <p className="font-bold whitespace-nowrap">
          ₹{product.price?.toLocaleString("en-IN")}
        </p>
      </div>

      {user?.role !== "admin" && (
        <button
          type="button"
          onClick={handleAddToCart}
          className="dark-button w-full mt-4 flex items-center justify-center gap-2"
        >
          {added ? (
            <>
              <Check size={16} /> Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart size={16} /> Add to Cart
            </>
          )}
        </button>
      )}
    </motion.div>
  );
}

export default ProductCard;