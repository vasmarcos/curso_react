import { 
    getFirestore, 
    collection,
    doc, 
    getDocs,
    getDoc,
    query,
    where,
    addDoc} from "firebase/firestore";
import { app } from "./config";


const db = getFirestore(app)

const normalizeDoc = (d) => {
  const data = d.data();
  const id = d.id;
  return { id, docId: id, ...data }; 
};

// Obtener todos los productos
export const getItems = async () => {
  const snap = await getDocs(collection(db, "productos"));
  return snap.docs.map(normalizeDoc);
};

// Obtener todas las categorías
export const getCategories = async () => {
  const snap = await getDocs(collection(db, "categorias"));
  return snap.docs.map(normalizeDoc);
};

// Obtener un producto por su id (antes docId)
export const getItemByDocId = async (docId) => {
  const ref = doc(db, "productos", docId);
  const snap = await getDoc(ref);
  return snap.exists() ? { id: snap.id, docId: snap.id, ...snap.data() } : null;
};

// Obtener productos por categoría
export const getItemByCategory = async (category) => {
  const q = query(collection(db, "productos"), where("category", "==", category));
  const snap = await getDocs(q);
  return snap.docs.map(normalizeDoc);
};

// Crear orden de compra
export const createOrder = async (order) => {
  const docRef = await addDoc(collection(db, "ordenes"), order);
  return docRef.id;
};
