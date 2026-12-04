import { useCallback, useEffect, useMemo, useState } from "react";
import type { MenuItem } from "../assets/data";

const CART_STORAGE_KEY = "mobile-ordering-app:cart";

export type CartItem = {
  itemId: number;
  quantity: number;
};

export interface OrderedItem extends MenuItem {
  quantity: number;
  subtotal: number;
}

function loadCartFromStorage(): CartItem[] {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) return [];
    const parsed: unknown = JSON.parse(savedCart);
    if (!Array.isArray(parsed)) return [];
    const deduplicated = new Map<number, number>();
    for (const item of parsed) {
      if (
        typeof item === "object" &&
        item !== null &&
        "itemId" in item &&
        "quantity" in item &&
        typeof item.itemId === "number" &&
        typeof item.quantity === "number" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      ) {
        deduplicated.set(item.itemId, item.quantity);
      }
    }
    return Array.from(deduplicated, ([itemId, quantity]) => ({
      itemId,
      quantity,
    }));
  } catch {
    return [];
  }
}

export function useCart(menuItems: MenuItem[]) {
  const [cart, setCart] = useState(loadCartFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors (e.g. private browsing or full quota)
    }
  }, [cart]);

  const menuItemsById = useMemo(
    () => new Map(menuItems.map((item) => [item.id, item])),
    [menuItems],
  );

  const addToCart = useCallback(
    (itemId: number) => {
      if (!menuItemsById.has(itemId)) return;
      setCart((prevCart) => {
        const existingItem = prevCart.find(
          (cartItem) => cartItem.itemId === itemId,
        );
        if (existingItem) {
          return prevCart.map((cartItem) =>
            cartItem.itemId === itemId
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem,
          );
        }
        return [...prevCart, { itemId, quantity: 1 }];
      });
    },
    [menuItemsById],
  );

  const decrementItem = useCallback((itemId: number) => {
    setCart((prevCart) =>
      prevCart
        .map((cartItem) =>
          cartItem.itemId === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem,
        )
        .filter((cartItem) => cartItem.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((itemId: number) => {
    setCart((prevCart) =>
      prevCart.filter((cartItem) => cartItem.itemId !== itemId),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const orderedItems = useMemo(
    () =>
      cart.reduce<OrderedItem[]>((items, cartItem) => {
        const menuItem = menuItemsById.get(cartItem.itemId);
        if (!menuItem) return items;
        items.push({
          ...menuItem,
          quantity: cartItem.quantity,
          subtotal: menuItem.price * cartItem.quantity,
        });
        return items;
      }, []),
    [cart, menuItemsById],
  );

  const numberOfItems = useMemo(
    () => cart.reduce((total, cartItem) => total + cartItem.quantity, 0),
    [cart],
  );

  const totalPrice = useMemo(
    () => orderedItems.reduce((total, item) => total + item.subtotal, 0),
    [orderedItems],
  );

  return {
    orderedItems,
    numberOfItems,
    totalPrice,
    addToCart,
    decrementItem,
    removeFromCart,
    clearCart,
  };
}

export type Cart = ReturnType<typeof useCart>;
