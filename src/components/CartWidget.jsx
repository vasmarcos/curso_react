import Badge from "react-bootstrap/Badge"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { useNavigate } from "react-router"


export default function CartWidget({ count = 0, onClick }) {
    const {getQuantity} = useContext(CartContext)
    const quantity = getQuantity()
    const navigate = useNavigate()
    return (
        <button
            onClick={()=>navigate('/cart')}
            aria-label={`Carrito, ${count} artículos`}
            style={{
                position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 8,
                borderRadius: 12, padding: '8px 12px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer'
            }}
        >
            <span role="img" aria-hidden>🛒</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Carrito</span>
            <Badge>{quantity}</Badge>
        </button>
    )
}