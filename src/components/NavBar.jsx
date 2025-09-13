import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import CartWidget from './CartWidget.jsx';
import { Link, NavLink } from 'react-router-dom';

function NavBar({ categories = [] }) {
    // 👇 Links fijos en el menú principal
    const extraLinks = [
        { name: "Ofertas", path: "/ofertas" },
        { name: "Novedades", path: "/novedades" },
        { name: "Contacto", path: "/contacto" },
        { name: "Servicios", path: "/servicios" }
    ];

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand as={Link} to="/">Caleta Bike Shop</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">

                        <Nav.Link as={NavLink} to="/">Inicio</Nav.Link>

                        {/* Dropdown con categorías de la API */}
                        <NavDropdown title="Categorías" id="basic-nav-dropdown">
                            {categories.map(category => (
                                <NavDropdown.Item
                                    as={Link}
                                    to={`/category/${category}`}
                                    key={category}
                                >
                                    {category}
                                </NavDropdown.Item>
                            ))}
                        </NavDropdown>

                        {/* Links fijos como parte del menú principal */}
                        {extraLinks.map(link => (
                            <Nav.Link as={NavLink} to={link.path} key={link.name}>
                                {link.name}
                            </Nav.Link>
                        ))}

                    </Nav>
                </Navbar.Collapse>
                <CartWidget />
            </Container>
        </Navbar>
    );
}

export default NavBar;