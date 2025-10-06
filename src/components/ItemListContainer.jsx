import { useState, useEffect} from 'react'
import ItemList from './ItemList'
import { data, useParams } from 'react-router-dom'
import { getItems, getItemByCategory } from '../firebase/db'

function ItemListContainer() {
  const [items, setItems] = useState([])
  const { id } = useParams()
  

  useEffect(() => {
    
    if (id) {
      getItemByCategory(id)
        .then(data => setItems(data))
    } else {
      getItems()
        .then(data => setItems(data))
    }
  }, [id])

  return <ItemList items={items} />
}

export default ItemListContainer