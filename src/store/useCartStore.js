import { create } from 'zustand';
import { persist } from 'zustand/middleware';

function computeTotals(cart) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return { totalItems, totalPrice };
}

const useCartStore = create(
  persist(
    (set) => ({
      cart: [],
      totalItems: 0,
      totalPrice: 0,

      addItem: (product) =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          const cart = existing
            ? state.cart.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              )
            : [...state.cart, { ...product, quantity: 1 }];
          return { cart, ...computeTotals(cart) };
        }),

      removeItem: (productId) =>
        set((state) => {
          const cart = state.cart.filter((item) => item.id !== productId);
          return { cart, ...computeTotals(cart) };
        }),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          const cart =
            quantity <= 0
              ? state.cart.filter((item) => item.id !== productId)
              : state.cart.map((item) =>
                  item.id === productId ? { ...item, quantity } : item
                );
          return { cart, ...computeTotals(cart) };
        }),

      clearCart: () => set({ cart: [], totalItems: 0, totalPrice: 0 }),
    }),
    {
      name: 'cart-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          const totals = computeTotals(state.cart);
          state.totalItems = totals.totalItems;
          state.totalPrice = totals.totalPrice;
        }
      },
    }
  )
);

export default useCartStore;
