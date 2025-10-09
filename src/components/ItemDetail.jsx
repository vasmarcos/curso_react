import Col from "react-bootstrap/Col"
import Container from "react-bootstrap/Container"
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row"
import Counter from "./Counter"

function ItemDetail({ item }) {
    return (
        <Container className="mt-5">
            <Row className="align-items-center">
                <Col md={5} className="text-center mb-4 mb-md-0">
                    <Image
                        src={item?.image}
                        alt={item?.title}
                        fluid
                        rounded
                        className="shadow-sm"
                        style={{ maxHeight: "300px", objectFit: "cover" }}
                    />
                </Col>
                <Col md={7}>
                    <h2 className="fw-bold">{item?.title}</h2>
                    <h4 className="text-success mb-3">${item?.price}</h4>
                    <p className="text-muted">{item?.description}</p>
                    <h5>Stock disponible: {item?.stock} </h5>
                    <div className="mt-3">
                        <Counter item={item}/>
                    </div>
                </Col>
            </Row>
        </Container>
    )

}

export default ItemDetail