import { useState, useContext } from "react"
import { CartContext } from "../context/CartContext";


function Counter({item}) {
    const [count, setCount] = useState(0);

    const { addToCart, getAvailableStock} = useContext(CartContext)
    const available = getAvailableStock(item.id, item.stock) 
    const disabledPlus = count >= available
    const add = () => setCount(count + 1);

    const sub = () => setCount(c => Math.max(0, c - 1))

    const handleAddToCart = () => {
        addToCart({...item, count})
    }

    return (
        <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-danger" onClick={sub} disabled={count===0}>-</button>
            <span className="badge bg-light text-dark fs-6 px-3">{count}</span>
            <button className="btn btn-outline-success" onClick={add} disabled={disabledPlus}>+</button>
            <button className="btn btn-outline-primary" onClick={handleAddToCart}>Agregar al carrito</button>
        </div>
    );
}

export default Counter