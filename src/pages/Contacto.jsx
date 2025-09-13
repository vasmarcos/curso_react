import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

export default function Contacto() {
    return (
        <Container className="py-4" style={{ maxWidth: 720 }}>
            <h2 className="fw-bold mb-3">Contacto</h2>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Nombre</Form.Label>
                    <Form.Control placeholder="Tu nombre" />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="nombre@correo.com" />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Mensaje</Form.Label>
                    <Form.Control as="textarea" rows={4} placeholder="¿En qué podemos ayudarte?" />
                </Form.Group>
                <Button variant="primary">Enviar</Button>
            </Form>
        </Container>
    );
}