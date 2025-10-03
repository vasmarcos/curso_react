import { Routes, Route } from "react-router-dom";
import Banner from "./components/Banner.jsx";
import NavBarContainer from "./components/NavBarContainer.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";
import ItemDetailContainer from "./components/ItemDetailContainer.jsx";
import Ofertas from "./pages/Ofertas.jsx";
import Novedades from "./pages/Novedades.jsx";
import Contacto from "./pages/Contacto.jsx";
import Servicios from "./pages/Servicios.jsx";
import Container from "react-bootstrap/Container";

export default function App() {
  return (
    <>
      <NavBarContainer brand="Caleta Bike Shop" />
      <Banner img="https://vasmarcos.github.io/caleta-bikeshop/img/slidebar/slide-02.jpeg" height={420} />
      <Container className="py-4">
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/category/:id" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="/ofertas" element={<Ofertas />} />
          <Route path="/novedades" element={<Novedades />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="*" element={<h2 className="p-4">Página no encontrada</h2>} />
        </Routes>
      </Container>
    </>
  );
}