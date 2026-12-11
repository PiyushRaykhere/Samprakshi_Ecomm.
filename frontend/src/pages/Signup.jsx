import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import API from "../services/api";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await API.post("/auth/signup", form);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.dispatchEvent(new Event("authChanged"));

      navigate("/");

    } catch (error) {
      setError(error.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-5 py-12 bg-cream">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-black/5"
      >
        <div className="bg-ink text-white w-12 h-12 rounded-xl flex items-center justify-center">
          <ShoppingBag size={23} />
        </div>

        <h1 className="text-3xl font-bold mt-7">Create account.</h1>

        <p className="text-muted text-sm mt-2">
          Join SAMPRAKSHI and discover something different.
        </p>

        {error && (
          <p className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mt-5">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <div>
            <label className="form-label">Full name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="form-input"
              required
            />
          </div>

          <div>
            <label className="form-label">Email address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="form-input"
              required
            />
          </div>

          <div>
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              className="form-input"
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="dark-button w-full flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create account"}
            {!loading && <ArrowRight size={18} />}
          </button>

        </form>

        <p className="text-center text-sm text-muted mt-7">
          Already registered?{" "}
          <Link to="/login" className="font-bold text-black hover:text-orange">
            Login
          </Link>
        </p>

      </motion.div>
    </div>
  );
}

export default Signup;