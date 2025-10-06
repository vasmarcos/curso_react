import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { useNavigate } from "react-router-dom";

function CartContainer() {
    const { cart, getTotal, clearCart } = useContext(CartContext);

    if (cart.length === 0) {
        return (
            <div className="p-4 text-center">
                🛒 <strong>No hay productos en el carrito</strong>
            </div>
        );
    }

    return (
        <div className="container my-4">
            <h2 className="mb-4 text-center">🛍️ Carrito de compras</h2>

            <ul className="list-group mb-4">
                {cart.map((item) => (
                    <li
                        key={item.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                    >
                        <div>
                            <strong>{item.title}</strong> <br />
                            Cantidad: {item.count} | Precio: ${item.price}
                        </div>
                        <span className="badge bg-secondary rounded-pill">
                            ${item.price * item.count}
                        </span>
                    </li>
                ))}
            </ul>

            <div className="text-center mt-4">
                <h4 className="mb-3">
                    💰 Total: <strong>${getTotal()}</strong>
                </h4>

                <div className="d-flex justify-content-center gap-3">
                    <button className="btn btn-danger" onClick={clearCart}>
                        Vaciar carrito
                    </button>
                    <button
                        className="btn btn-success"
                        onClick={() => navigate("/checkout")} 
                    >
                        Finalizar compra
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CartContainer