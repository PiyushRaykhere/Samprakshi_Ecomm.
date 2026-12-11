export const getCart = () => {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
};

const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cartChanged"));
};

export const addToCart = (product) => {
  const cart = getCart();
  const existing = cart.find((item) => item._id === product._id);

  if (existing) {
    const updated = cart.map((item) =>
      item._id === product._id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    saveCart(updated);
    return updated;
  }

  const updated = [...cart, { ...product, quantity: 1 }];
  saveCart(updated);
  return updated;
};

export const updateQuantity = (id, quantity) => {
  const cart = getCart();

  if (quantity <= 0) {
    const updated = cart.filter((item) => item._id !== id);
    saveCart(updated);
    return updated;
  }

  const updated = cart.map((item) =>
    item._id === id ? { ...item, quantity } : item
  );
  saveCart(updated);
  return updated;
};

export const removeFromCart = (id) => {
  const updated = getCart().filter((item) => item._id !== id);
  saveCart(updated);
  return updated;
};

export const clearCart = () => {
  saveCart([]);
  return [];
};

