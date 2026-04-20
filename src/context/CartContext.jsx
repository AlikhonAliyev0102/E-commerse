import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "alishop_cart";

function cartReducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return action.payload ?? state;
    case "ADD":
      const existing = state.find((i) => i.id === action.payload.id && i.size === action.payload.size);
      if (existing) {
        return state.map((i) =>
          i.id === action.payload.id && i.size === action.payload.size
            ? { ...i, quantity: i.quantity + (action.payload.quantity ?? 1) }
            : i
        );
      }
      return [...state, { ...action.payload, quantity: action.payload.quantity ?? 1 }];
    case "UPDATE_QUANTITY":
      return state.map((i) =>
        i.id === action.payload.id && i.size === action.payload.size
          ? { ...i, quantity: Math.max(0, action.payload.quantity) }
          : i
      ).filter((i) => i.quantity > 0);
    case "REMOVE":
      return state.filter(
        (i) => !(i.id === action.payload.id && i.size === action.payload.size)
      );
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) dispatch({ type: "LOAD", payload: JSON.parse(stored) });
    } catch (_) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {}
  }, [cart]);

  const addToCart = (item) => dispatch({ type: "ADD", payload: item });
  const updateQuantity = (id, size, quantity) =>
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, size, quantity } });
  const removeFromCart = (id, size) =>
    dispatch({ type: "REMOVE", payload: { id, size } });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
