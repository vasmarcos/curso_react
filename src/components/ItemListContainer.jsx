import { useState, useEffect } from 'react'
import ItemList from './ItemList'
import { useParams } from 'react-router-dom'

function ItemListContainer() {
  const [items, setItems] = useState([])
  const { id } = useParams()

  useEffect(() => {
    const urlAll = 'https://dummyjson.com/products'
    const urlCategory = `https://dummyjson.com/products/category/${id}`

    fetch(id ? urlCategory : urlAll)
      .then(res => res.json())
      .then(data => setItems(id ? data.products : data.products))     .catch(err => {
        console.error('Error al obtener productos:', err)
        setItems([]) 
      })
  }, [id])

  return <ItemList items={items} />
}

export default ItemListContainer