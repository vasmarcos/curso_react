import Container from "react-bootstrap/Container";
import Alert from "react-bootstrap/Alert";

export default function Ofertas() {
    return (
        <Container className="py-4">
            <h2 className="fw-bold mb-3">Ofertas</h2>
            <Alert variant="success">🔥 ¡Aprovechá los descuentos de la semana!</Alert>
            <p className="text-muted">Muy pronto vas a ver las mejores promos acá.</p>
        </Container>
    );
}