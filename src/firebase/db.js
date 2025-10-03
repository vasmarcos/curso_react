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


// Obtener todos los productos
export const getItems = async () => {
  const querySnapshot = await getDocs(collection(db, "productos"));
  const items = [];
  querySnapshot.forEach((d) => {
    items.push({ ...d.data(), docId: d.id });
  });
  return items;
};

// Obtener todos las categorias
export const getCategories = async () => {
  const querySnapshot = await getDocs(collection(db, "categorias"));
  const categories = [];
  querySnapshot.forEach((d) => {
    categories.push({ ...d.data(), docId: d.id });
  });
  return categories;
};

// Obtener un producto por su docId
export const getItemByDocId = async (docId) => {
  const snap = await getDoc(doc(db, "productos", docId));
  return snap.exists() ? { docId: snap.id, ...snap.data() } : null;
};

// Obtener los producto por su categoria
export const getItemByCategory = async (category) => {
  const q = query(collection(db,"productos"),where("category","==",category))
  const items = []
  const querySnapshot = await getDocs(q)
  querySnapshot.forEach((doc)=>{
    items.push({...doc.data(), docId:doc.id})
  }) 
  return items;
};

// Crear orden de comprar y guardarla en la base de datos
export const createOrder = async (order) => {
    const docRef = await addDoc(collection(db, "ordenes"), order)
    console.log("Document written with ID: ", docRef.id)
}