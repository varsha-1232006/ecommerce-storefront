
/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedItems = localStorage.getItem("marketly-cart");
      return savedItems ? JSON.parse(savedItems) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem(
      "marketly-cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);
  const addToCart = (product) => {
    setCartItems((items) => {
      const existingItem = items.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...items,
        { ...product, quantity: 1 }
      ];
    });
  };
  const increaseQuantity = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };
  const decreaseQuantity = (id) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };
  const removeFromCart = (id) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id)
    );
  };
  const clearCart = () => {
    setCartItems([]);
  };
  const itemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  const grandTotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const value = {
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    itemCount,
    grandTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const context = useContext(CartContext);

  if (context === null) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
