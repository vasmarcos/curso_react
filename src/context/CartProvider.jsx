import { useState } from 'react'
import { CartContext } from './CartContext'


function CartProvider({ children }) {
    const [cart, setCart] = useState([])

    const addToCart = item => setCart([...cart, item])

    const clearCart = () => { setCart([]) };

    const getQuantity = () => {
        const quantities = cart.map(item => item.count)
        const total = quantities.reduce((acc, current) => acc + current, 0)
        return total
    }
    const getItemCount = (id) => cart.find(item => item.id === id)?.count ?? 0

    const getAvailableStock = (id, stock) => {
        if (stock == null) return Infinity
        const inCart = getItemCount(id)
        return Math.max(0, stock - inCart)
    }

    const getTotal = () => cart.reduce((acc, item) => acc + item.price * item.count, 0);

    return (
        <CartContext.Provider value={{ addToCart, clearCart, getQuantity, getAvailableStock, getTotal, cart }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider
