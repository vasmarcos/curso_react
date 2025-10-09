import Container from "react-bootstrap/Container";
import ListGroup from "react-bootstrap/ListGroup";

export default function Servicios() {
    return (
        <Container className="py-4">
            <h2 className="fw-bold mb-3">Servicios</h2>
            <ListGroup>
                <ListGroup.Item>Ajuste y mantenimiento de bicis</ListGroup.Item>
                <ListGroup.Item>Armado y puesta a punto</ListGroup.Item>
                <ListGroup.Item>Asesoramiento en componentes</ListGroup.Item>
            </ListGroup>
        </Container>
    );
}