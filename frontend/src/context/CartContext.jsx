import { createContext, useContext, useReducer, useEffect } from "react";
import {
  addToCartService,
  getCartService,
  removeFromCartService,
  clearCartService,
} from "../services/userService";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-hot-toast";
import { data } from "react-router-dom";

const CartContext = createContext();

const initialState = [
  {
    cartItems: [],
    loading: false,
  },
];

//console.log(initialState.cartItems);

function cartReducer(state, action) {
  switch (action.type) {
    case "SET_CART":
      return { ...state, cartItems: action.payload, loading: false };
    case "LOADING":
      return { ...state, loading: true };
    case "CLEAR_CART":
      return { ...state, cartItems: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { user } = useAuth();

  useEffect(() => {
    const fetchCart = async () => {
      if (!user?._id) return;
      dispatch({ type: "LOADING" });
      try {
        const { data } = await getCartService(user._id);
        //console.log(data);

        dispatch({ type: "SET_CART", payload: data });
      } catch (err) {
        console.error("Failed to fetch cart:", err);
      }
    };
    fetchCart();
  }, [user, state.cartItems]);

  const addToCart = async (productId, qty = 1) => {
    try {
      const { data } = await addToCartService(user._id, productId, qty);
      console.log(data);
      dispatch({ type: "SET_CART", payload: data.cart });
      toast.success(data.message);
    } catch (err) {
      console.error("Add to cart failed:", err);
      toast.error(data?.message || "Failed to add item to cart");
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await removeFromCartService(user._id, productId);
      //console.log(data.cart);

      dispatch({ type: "SET_CART", payload: data.cart });
      toast.success("Item removed from cart");
    } catch (err) {
      console.error("Remove from cart failed:", err);
      toast.error("Failed to remove item from cart");
    }
  };
  const clearCart = async () => {
    try {
      await clearCartService(user._id);
      dispatch({ type: "CLEAR_CART" });
      toast.success("Cart cleared");
    } catch (err) {
      console.error("Clear cart failed:", err);
      toast.error("Failed to clear cart");
    }
  };

  return (
    <CartContext.Provider
      value={{ state, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
