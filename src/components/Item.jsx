import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';

function Item({ item }) {
    return (
        <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm">
                <Card.Img
                    variant="top"
                    src={item.thumbnail}
                    alt={item.title}
                    style={{ objectFit: "cover", height: "180px" }}
                />
                <Card.Body className="d-flex flex-column">
                    <Card.Title className="text-truncate">{item.title}</Card.Title>
                    <h6 className="text-success fw-bold">${item.price}</h6>
                    <Card.Text className="flex-grow-1 text-muted">
                        {item.description.length > 60
                            ? item.description.substring(0, 60) + "..."
                            : item.description}
                    </Card.Text>
                    <Link className="btn btn-primary mt-auto" to={`/item/${item.id}`}>
                        Ver Más
                    </Link>
                </Card.Body>
            </Card>
        </Col>
    );
}

export default Item;