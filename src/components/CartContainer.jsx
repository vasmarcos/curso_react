import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function CartContainer() {
    const { cart, getTotal, clearCart, removeItem, removeItemAt } = useContext(CartContext);
    const navigate = useNavigate();

    const [showConfirm, setShowConfirm] = useState(false);
    const [pendingDelete, setPendingDelete] = useState(null);

    const openConfirmItem = (item, index) => {
        setPendingDelete({
            type: "item",
            id: item?.id ?? null,
            index,
            title: item?.title ?? "Producto",
        });
        setShowConfirm(true);
    };

    const openConfirmAll = () => {
        setPendingDelete({ type: "all" });
        setShowConfirm(true);
    };

    const closeConfirm = () => {
        setShowConfirm(false);
        setPendingDelete(null);
    };

    const confirmDelete = () => {
        if (pendingDelete?.type === "item") {
            if (pendingDelete.id != null) {
                removeItem(pendingDelete.id);
            } else if (typeof pendingDelete.index === "number") {
                removeItemAt(pendingDelete.index);
            }
        } else if (pendingDelete?.type === "all") {
            clearCart();
        }
        closeConfirm();
    };

    if (cart.length === 0) {
        return (
            <div className="p-4 text-center">
                <p className="mb-3">
                    🛒 <strong>No hay productos en el carrito</strong>
                </p>
                <button className="btn btn-primary" onClick={() => navigate("/")}> Ver productos </button>
            </div>
        );
    }

    return (
        <div className="container my-4">
            <h2 className="mb-4 text-center">🛍️ Carrito de compras</h2>

            <ul className="list-group mb-4">
                {cart.map((item, index) => {
                    const keyId = item?.id ?? item?.product?.id ?? item?.sku ?? `${item.title}-${index}`;
                    return (
                        <li
                            key={keyId}
                            className="list-group-item d-flex justify-content-between align-items-center"
                        >
                            <div>
                                <strong>{item.title}</strong> <br />
                                Cantidad: {item.count} | Precio: ${item.price}
                            </div>

                            <div className="d-flex align-items-center gap-3">
                                <span className="badge bg-secondary rounded-pill">
                                    ${item.price * item.count}
                                </span>
                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => openConfirmItem(item, index)}
                                    aria-label={`Eliminar ${item.title}`}
                                    title="Eliminar"
                                >
                                    ❌
                                </button>
                            </div>
                        </li>
                    );
                })}
            </ul>

            <div className="text-center mt-4">
                <h4 className="mb-3">
                    💰 Total: <strong>${getTotal()}</strong>
                </h4>

                <div className="d-flex justify-content-center gap-3">
                    <button type="button" className="btn btn-danger" onClick={openConfirmAll}>
                        Vaciar carrito
                    </button>
                    <button
                        type="button"
                        className="btn btn-success"
                        onClick={() => navigate("/checkout")}
                    >
                        Finalizar compra
                    </button>
                </div>
            </div>

            <Modal show={showConfirm} onHide={closeConfirm} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirmar eliminación</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {pendingDelete?.type === "all" ? (
                        <>¿Seguro que querés <strong>vaciar todo el carrito</strong>?</>
                    ) : (
                        <>
                            ¿Seguro que querés eliminar <strong>{pendingDelete?.title}</strong> del carrito?
                        </>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={closeConfirm}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        Eliminar
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default CartContainer;
