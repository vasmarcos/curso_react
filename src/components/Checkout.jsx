import { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { serverTimestamp } from "firebase/firestore";
import { createOrder } from "../firebase/db";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, getTotal, clearCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  if (!cart.length) {
    return <div>No tenés productos en el carrito 😉</div>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    const form = e.currentTarget;
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const email = form.elements.email.value.trim();

    const order = {
      buyer: { name, phone, email },
      items: cart.map(({ id, title, price, count }) => ({ id, title, price, count })),
      total: getTotal(),
      date: serverTimestamp(),
    };

    try {
      const orderId = await createOrder(order); 
      clearCart();
      alert(`🎉 ¡Orden creada! ID: ${orderId}`);
      form.reset();
      navigate("/");  
    } catch (err) {
      console.error("Error al crear la orden:", err);
      alert("Ocurrió un error al crear la orden. Intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Form onSubmit={handleSubmit} noValidate>
        <Form.Group className="mb-3" controlId="nombre">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            name="name"
            type="text"
            placeholder="Ingrese su nombre"
            required
            minLength={2}
            autoComplete="name"
            defaultValue="Marcos Vasquez"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="telefono">
          <Form.Label>Teléfono</Form.Label>
          <Form.Control
            name="phone"
            type="tel"
            placeholder="11 2345-6789"
            required
            inputMode="tel"
            autoComplete="tel"
            pattern="^[0-9()+\\s-]{6,20}$"
            defaultValue="2974703796"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control
            name="email"
            type="email"
            placeholder="nombre@correo.com"
            required
            autoComplete="email"
            defaultValue="vasmarcos.93@gmail.com"
          />
        </Form.Group>

        <Button variant="dark" type="submit" disabled={loading}>
          {loading ? "Procesando..." : "Finalizar compra 🎉"}
        </Button>
      </Form>
    </div>
  );
}

export default Checkout;