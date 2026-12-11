import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RefreshCw
} from "lucide-react";

import API from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get("/products");
        setProducts(data);
      } catch (error) {
        console.log("Unable to load products:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-cream">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 pt-10 pb-16">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 bg-[#EDE5D8] rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-orange" />
              New collection 2026
            </span>

            <h1 className="text-5xl md:text-7xl lg:text-[82px] font-bold leading-[1.05] tracking-tight">
              Style that
              <br />
              speaks
              <br />
              <span className="font-serif italic font-normal text-orange">
                for itself.
              </span>
            </h1>

            <p className="text-muted text-base md:text-lg max-w-md mt-7 leading-relaxed">
              Discover products designed to make everyday living
              a little more beautiful. Quality, simplicity and
              style — all in one place.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-9">
              <a href="#shop" className="dark-button flex items-center gap-3">
                Explore Collection <ArrowRight size={18} />
              </a>

              <span className="text-xs text-muted">
                 Selected for you.
              </span>
            </div>

            <div className="flex gap-10 mt-14 pt-8 border-t border-black/10">
              <div>
                <h3 className="text-3xl font-bold">100%</h3>
                <p className="text-xs text-muted mt-1">Quality focused</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold">24/7</h3>
                <p className="text-xs text-muted mt-1">Online shopping</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold">Easy</h3>
                <p className="text-xs text-muted mt-1">Shopping experience</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="rounded-[30px] overflow-hidden h-[440px] md:h-[590px] bg-[#E9E1D5]">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
                alt="Fashion collection"
                className="w-full h-full object-cover"
              />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-5 md:-left-10 bg-white rounded-2xl p-5 shadow-xl max-w-[210px]"
            >
              <p className="text-xs text-muted uppercase tracking-widest">
                Curated for you
              </p>
              <h3 className="text-lg font-bold mt-2">
                Everyday essentials.
              </h3>
              <p className="text-xs text-muted mt-2">
                Less ordinary. More you.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Benefits */}
      <section className="bg-ink text-white py-8">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 sm:grid-cols-3 gap-8">

          <div className="flex items-center gap-4">
            <Truck size={26} className="text-orange" />
            <div>
              <h4 className="font-semibold text-sm">Easy Shopping</h4>
              <p className="text-xs text-gray-400 mt-1">Simple and smooth experience</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ShieldCheck size={26} className="text-orange" />
            <div>
              <h4 className="font-semibold text-sm">Quality Products</h4>
              <p className="text-xs text-gray-400 mt-1">Products worth choosing</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <RefreshCw size={26} className="text-orange" />
            <div>
              <h4 className="font-semibold text-sm">Customer First</h4>
              <p className="text-xs text-gray-400 mt-1">Your experience matters</p>
            </div>
          </div>

        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-orange text-xs font-bold tracking-[0.2em] uppercase">
              Find your style
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              Shop by category.
            </h2>
          </div>
          <a href="#shop" className="hidden sm:flex items-center gap-2 text-sm font-semibold">
            View all <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

          {[
            {
              name: "Fashion",
              image: "photo-1483985988355-763728e1935b"
            },
            {
              name: "Accessories",
              image: "photo-1503342217505-b0a15ec3261c"
            },
            {
              name: "Lifestyle",
              image: "photo-1494438639946-1ebd1d20bf85"
            }
          ].map((category, index) => (
            <motion.a
              href="#shop"
              key={category.name}
              whileHover={{ y: -7 }}
              className={`relative rounded-2xl overflow-hidden h-52 md:h-72 group ${
                index === 2 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <img
                src={`https://images.unsplash.com/${category.image}?w=700`}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition" />

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">{category.name}</h3>
                <p className="text-xs mt-2 flex items-center gap-2">
                  Explore collection <ArrowRight size={14} />
                </p>
              </div>
            </motion.a>
          ))}

        </div>
      </section>

      {/* Products */}
      <section id="shop" className="bg-white py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10">

          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-orange text-xs font-bold tracking-[0.2em] uppercase">
                Handpicked for you
              </p>
              <h2 className="text-4xl md:text-5xl font-bold mt-3">
                Featured products.
              </h2>
            </div>
            <span className="text-sm text-muted hidden sm:block">
              {products.length} products available
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="animate-pulse">
                  <div className="aspect-[4/5] rounded-2xl bg-gray-200" />
                  <div className="h-4 bg-gray-200 mt-4 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 mt-2 rounded w-1/3" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-cream rounded-2xl">
              <ShoppingBag size={40} className="mx-auto text-muted" />
              <h3 className="text-xl font-bold mt-4">No products yet</h3>
              <p className="text-muted text-sm mt-2">
                Our collection will be available soon.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
              {products.map((product, index) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  index={index}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Promotional section */}
      <section id="about" className="max-w-7xl mx-auto px-5 md:px-10 py-20">
        <div className="bg-[#EAE3D8] rounded-[30px] overflow-hidden grid md:grid-cols-2 items-center">

          <div className="p-8 md:p-16">
            <p className="text-orange text-xs uppercase font-bold tracking-widest">
              The SAMPRAKSHI philosophy
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mt-5">
              Good things.
              <br />
              Great choices.
            </h2>

            <p className="text-muted mt-6 leading-relaxed max-w-sm">
              We believe shopping should be simple, enjoyable
              and inspiring. Find products that fit your
              lifestyle without compromising on quality.
            </p>

            {/* <Link to="/signup" className="dark-button inline-flex items-center gap-3 mt-8">
              Join our community <ArrowRight size={18} />
            </Link> */}
          </div>

          <div className="h-80 md:h-[480px]">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
              alt="Our collection"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-5 md:px-10">

          <div className="flex flex-col md:flex-row justify-between gap-8 pb-12 border-b border-white/10">

            <div>
              <h2 className="text-3xl font-bold">
                N<span className="text-orange">O</span>VA.
              </h2>
              <p className="text-gray-400 text-sm mt-4 max-w-xs">
                Discover better choices for everyday living.
                Simple shopping, thoughtful products.
              </p>
            </div>

            <div className="flex gap-16">
              <div>
                <h4 className="font-semibold mb-4">Explore</h4>
                <div className="flex flex-col gap-3 text-sm text-gray-400">
                  <Link to="/">Home</Link>
                  <a href="/#shop">Shop</a>
                  <a href="/#about">About</a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Account</h4>
                <div className="flex flex-col gap-3 text-sm text-gray-400">
                  <Link to="/login">Login</Link>
                  <Link to="/signup">Register</Link>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-gray-500 pt-7">
            © 2026 SAMPRAKSHI. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default Home;