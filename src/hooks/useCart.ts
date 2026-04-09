import { useSelector } from "react-redux";
import { IRootState } from "../store";
import { CartItem } from "../types/cart.types";

export function useCart() {
  const cart = useSelector((state: IRootState) => state.cart);
  const items: CartItem[] = cart.items;
  return {
    items,
    totalItem: cart.items.reduce((acc, item) => acc + item.quantity, 0),
    totalPrice: cart.totalPrice,
  };
}
