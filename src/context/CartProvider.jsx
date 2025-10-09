import { useState } from 'react'
import { CartContext } from './CartContext'

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    if (!item?.id) {
      return;
    }

    setCart((prevCart) => {
      const idx = prevCart.findIndex(i => String(i.id) === String(item.id));
      if (idx >= 0) {
        const copy = [...prevCart];
        copy[idx] = {
          ...copy[idx],
          count: (copy[idx].count ?? 0) + (item.count ?? 1),
        };
        return copy;
      }
      return [...prevCart, { ...item, count: item.count ?? 1 }];
    });
  };


  const removeItem = (id) => {
    setCart(prev => prev.filter(item => String(item.id) !== String(id)));
  };


  const removeItemAt = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  const getItemCount = (id) =>
    cart.find(item => String(item.id) === String(id))?.count ?? 0;

  const getAvailableStock = (id, stock) => {
    if (stock == null) return Infinity;
    const inCart = getItemCount(id);
    return Math.max(0, stock - inCart);
  };

  const getQuantity = () =>
    cart.reduce((acc, item) => acc + (item.count ?? 0), 0);

  const getTotal = () =>
    cart.reduce((acc, item) => acc + (item.price ?? 0) * (item.count ?? 0), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeItem,
        removeItemAt,
        clearCart,
        getQuantity,
        getAvailableStock,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
