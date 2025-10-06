import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";
import { getItemByDocId } from "../firebase/db";

function ItemDetailContainer() {
  const { id } = useParams(); // este "id" es el docId de Firestore
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let alive = true;

    (async () => {
      if (!id) return;
      setLoading(true);
      setErrorMsg("");

      try {
        const data = await getItemByDocId(id);
        if (!alive) return;
        data ? setItem(data) : setErrorMsg("No se encontró el producto.");
      } catch (err) {
        console.error("Error al cargar producto:", err);
        if (alive) setErrorMsg("Ocurrió un error al cargar el producto.");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => { alive = false };
  }, [id]);

  if (loading) return <h2 className="text-center mt-5">Cargando producto...</h2>;
  if (errorMsg) return <h2 className="text-center mt-5">{errorMsg}</h2>;
  return item ? <ItemDetail item={item} /> : <h2 className="text-center mt-5">No se encontró el producto.</h2>;
}

export default ItemDetailContainer;

