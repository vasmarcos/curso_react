import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import CartWidget from './CartWidget.jsx';
import { Link, NavLink } from 'react-router-dom';

function NavBar({ categories = [] }) {
    const extraLinks = [
        { name: "Ofertas", path: "/ofertas" },
        { name: "Novedades", path: "/novedades" },
        { name: "Contacto", path: "/contacto" },
        { name: "Servicios", path: "/servicios" }
    ];

    return (
        <Navbar expand="lg" bg="dark" variant="dark" fixed="top" className="shadow-sm">
            <Container fluid>
                <Navbar.Brand as={Link} to="/" className="fw-semibold">
                    Caleta Bike Shop
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="main-nav" />
                <Navbar.Collapse id="main-nav">
                    <Nav className="me-auto align-items-lg-center">
                        <Nav.Link as={NavLink} to="/" end>
                            Inicio
                        </Nav.Link>

                        <NavDropdown title="Categorías" id="cats-dropdown" menuVariant="dark">
                            {categories.map((category) => (
                                <NavDropdown.Item
                                    as={Link}
                                    to={`/category/${category.categoryName}`}
                                    key={category.docId}
                                >
                                    {category.categoryName}
                                </NavDropdown.Item>
                            ))}
                        </NavDropdown>

                        {extraLinks.map(link => (
                            <Nav.Link as={NavLink} to={link.path} key={link.name}>
                                {link.name}
                            </Nav.Link>
                        ))}
                    </Nav>

                    <div className="d-flex ms-lg-3">
                        <CartWidget />
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavBar;
