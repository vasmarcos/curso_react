import React from 'react'


export default function CartWidget({ count = 0, onClick }) {
    return (
        <button
            onClick={onClick}
            aria-label={`Carrito, ${count} artículos`}
            style={{
                position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 8,
                borderRadius: 12, padding: '8px 12px', border: '1px solid #ddd', background: '#fff', cursor: 'pointer'
            }}
        >
            <span role="img" aria-hidden>🛒</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Carrito</span>
            <span style={{
                position: 'absolute', top: -6, right: -6, minWidth: 20, height: 20,
                display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700,
                background: '#000', color: '#fff', borderRadius: 999, padding: '0 4px'
            }}>
                {count}
            </span>
        </button>
    )
}