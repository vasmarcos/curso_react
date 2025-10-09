import { useState, useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";

function Counter({ item }) {
  const { addToCart, getAvailableStock } = useContext(CartContext);

  const available = getAvailableStock(item.id, item.stock);

  const [count, setCount] = useState(available > 0 ? 1 : 0);

  
  useEffect(() => {
    setCount(c => Math.max(0, Math.min(c, available > 0 ? available : 0)));
  }, [available]);

  const disabledMinus = count <= 0;
  const disabledPlus  = available <= 0 || count >= available;
  const disabledAdd   = available <= 0 || count === 0 || count > available;

  const add = () => setCount(c => Math.min(available, c + 1));
  const sub = () => setCount(c => Math.max(0, c - 1));

  const handleAddToCart = () => {
    if (disabledAdd) return;
    const qty = Math.max(0, Math.min(count, available));
    if (qty === 0) return;
    addToCart({ ...item, count: qty });
  };

  return (
    <div className="d-flex align-items-center gap-3">
      <button type="button" className="btn btn-outline-danger" onClick={sub} disabled={disabledMinus}>-</button>
      <span className="badge bg-light text-dark fs-6 px-3">{count}</span>
      <button type="button" className="btn btn-outline-success" onClick={add} disabled={disabledPlus}>+</button>
      <button type="button" className="btn btn-outline-primary" onClick={handleAddToCart} disabled={disabledAdd}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default Counter;

