import Container from "react-bootstrap/Container";
import Badge from "react-bootstrap/Badge";

export default function Novedades() {
    return (
        <Container className="py-4">
            <h2 className="fw-bold mb-3">
                Novedades <Badge bg="info">Nuevo</Badge>
            </h2>
            <p className="text-muted">Últimos lanzamientos y noticias de la tienda.</p>
        </Container>
    );
}