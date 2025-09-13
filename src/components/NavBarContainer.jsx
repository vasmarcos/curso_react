import { useEffect, useState } from 'react';
import NavBar from './NavBar.jsx';

function NavBarContainer ({ brand = 'Mi Tienda' }) {
  
    const [categories, setCategories] = useState([])

    useEffect (()=>{
        fetch('https://dummyjson.com/products/category-list')
        .then(res => res.json())
        .then(data => setCategories(data))
        .catch(err => console.error("Error cargando categorías:", err));
    },[]) 

    return (
        <NavBar brand={brand} categories={categories}></NavBar>
    )
}


export default NavBarContainer