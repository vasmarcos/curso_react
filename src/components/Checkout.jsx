import { useContext } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { serverTimestamp } from 'firebase/firestore';
import { createOrder } from '../firebase/db';

function Checkout() {
    //const {getTotal, cart} = useContext(CartContex)
    const handleSubmit = (e) => {
        e.preventdefault()
        const form = e.target;
        const nombre = form.name.value
        const tel = form.tel.value
        const email = form.email.value

        const order = { 
            buyer:{nombre, telefono, email},  
            //total: getTotal(), 
            //productos:cart, 
            date: serverTimestamp()
        }
    }
    createOrder(order)

    if (!cart.length){
        return <div>No tiene productos en el carrito 😉</div>
    }
    return (
        <div>
            <Form onSubmit={handleSubmit}>
                {/* Nombre */}
                <Form.Group className="mb-3" controlId="nombre">
                    <Form.Label>Nombre</Form.Label>
                    <Form.Control
                        name="name"
                        type="text"
                        placeholder="Ingrese su nombre"
                        required
                        minLength={2}
                        autoComplete="name"
                        defaultValue={"Marcos Vasquez"}
                    />
                    <Form.Control.Feedback type="invalid">
                        Ingresá tu nombre (mínimo 2 caracteres).
                    </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="telefono">
                    <Form.Label>Teléfono</Form.Label>
                    <Form.Control name="phone"
                        type="tel"
                        placeholder="11 2345-6789"
                        required
                        inputMode="tel"
                        autoComplete="tel"
                        pattern="^[0-9()+\s-]{6,20}$"
                        defaultValue={"2974703796"}
                    />
                    <Form.Control.Feedback type="invalid">
                        Ingresá un teléfono válido.
                    </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="email">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                        name="email"
                        type="email"
                        placeholder="nombre@correo.com"
                        required
                        autoComplete="email"
                        defaultValue={"vasmarcos.93@gmail.com"}
                    />
                    <Form.Control.Feedback type="invalid">
                        Ingresá un email válido.
                    </Form.Control.Feedback>
                </Form.Group>

                <Button variant="dark" type="submit">
                    Finalizar compra 🎉
                </Button>
            </Form>
        </div>
    );
}
export default Checkout