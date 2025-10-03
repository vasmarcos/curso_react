import { useEffect, useState } from 'react';
import NavBar from './NavBar.jsx';
import { getCategories } from '../firebase/db.js';


function NavBarContainer ({ brand = 'Mi Tienda' }) {
  
    const [categories, setCategories] = useState([])

    useEffect (()=>{
        getCategories()
            .then(data => setCategories(data))
    },[]) 

    return (
        <NavBar brand={brand} categories={categories}></NavBar>
    )
}


export default NavBarContainer