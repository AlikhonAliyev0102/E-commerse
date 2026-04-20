/**
 * Central export for all custom hooks.
 * useCart, useAuth, useProducts are provided by their respective contexts.
 */
export { useCart } from "../context/CartContext";
export { useAuth } from "../context/AuthContext";
export { useProducts } from "../context/ProductsContext";
export { useLocalStorage } from "./useLocalStorage";
