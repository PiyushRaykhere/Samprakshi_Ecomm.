import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, Plus, Trash2, LayoutDashboard } from "lucide-react";
import API from "../services/api";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: ""
  });

  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await API.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });

      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: ""
      });

      setShowForm(false);
      fetchProducts();

      alert("Product added successfully");

    } catch (error) {
      alert(error.response?.data?.message || "Unable to add product");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`);
      setProducts(products.filter((product) => product._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] px-5 md:px-10 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-5 mb-10">

          <div>
            <div className="flex items-center gap-2 text-orange text-xs font-bold uppercase tracking-widest">
              <LayoutDashboard size={16} />
              Administration
            </div>

            <h1 className="text-4xl font-bold mt-3">
              Dashboard.
            </h1>

            <p className="text-muted mt-2 text-sm">
              Manage your store and product inventory.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="dark-button flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            {showForm ? "Close Form" : "Add Product"}
          </button>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">

          <div className="bg-white p-7 rounded-2xl border border-black/5">
            <div className="flex justify-between">
              <p className="text-sm text-muted">Total Products</p>
              <Package className="text-orange" />
            </div>

            <h2 className="text-4xl font-bold mt-5">
              {products.length}
            </h2>
          </div>

          <div className="bg-ink text-white p-7 rounded-2xl">
            <p className="text-sm text-gray-400">Store Status</p>
            <h2 className="text-3xl font-bold mt-5">Active</h2>
            <p className="text-xs text-gray-400 mt-2">
              Your store is ready for customers.
            </p>
          </div>

        </div>

        {/* Add Product Form */}
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleAddProduct}
            className="bg-white rounded-2xl p-7 mb-10 border border-black/5"
          >
            <h2 className="text-2xl font-bold mb-7">Add new product</h2>

            <div className="grid sm:grid-cols-2 gap-5">

              {[
                { name: "name", label: "Product Name", type: "text" },
                { name: "category", label: "Category", type: "text" },
                { name: "price", label: "Price", type: "number" },
                { name: "stock", label: "Stock", type: "number" },
                { name: "image", label: "Image URL", type: "url" }
              ].map((field) => (
                <div key={field.name}>
                  <label className="form-label">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="form-input"
                    min={field.type === "number" ? "0" : undefined}
                    required
                  />
                </div>
              ))}

              <div className="sm:col-span-2">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="form-input min-h-28 resize-none"
                  required
                />
              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="dark-button mt-6"
            >
              {loading ? "Adding..." : "Save Product"}
            </button>

          </motion.form>
        )}

        {/* Product Table */}
        <div className="bg-white rounded-2xl overflow-hidden border border-black/5">

          <div className="p-6 border-b border-black/5">
            <h2 className="text-xl font-bold">Product Inventory</h2>
            <p className="text-xs text-muted mt-1">
              Manage all your listed products.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[650px]">

              <thead className="bg-[#F8F6F1] text-xs uppercase text-muted">
                <tr>
                  <th className="p-5">Product</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Price</th>
                  <th className="p-5">Stock</th>
                  <th className="p-5">Action</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-t border-black/5">

                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover bg-cream"
                        />
                        <span className="font-semibold text-sm">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-5 text-sm text-muted">
                      {product.category}
                    </td>

                    <td className="p-5 font-semibold text-sm">
                      ₹{product.price}
                    </td>

                    <td className="p-5 text-sm">
                      {product.stock}
                    </td>

                    <td className="p-5">
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>

                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-12 text-center text-muted">
                      No products added yet.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;