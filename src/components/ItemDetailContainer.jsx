import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        setLoading(true);
        fetch(`https://dummyjson.com/products/${id}`)
            .then((res) => res.json())
            .then((data) => setItem(data))
            .catch((err) => console.error("Error al cargar producto:", err))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <h2 className="text-center mt-5">Cargando producto...</h2>;
    }

    return item ? <ItemDetail item={item} /> : <h2>No se encontró el producto</h2>;
}

export default ItemDetailContainer;