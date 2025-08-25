import React from 'react'


export default function ItemListContainer({ message = 'Bienvenido/a a la tienda' }) {
    return (
        <section style={{ maxWidth: 1120, margin: '0 auto', padding: '32px 16px' }}>
            <h1 style={{ fontSize: 28, marginBottom: 8 }}>Catálogo</h1>
            <p style={{ color: '#666', marginBottom: 24 }}>{message}</p>


            {/* Placeholder de productos – en el futuro reemplazar por un map a cards reales */}
            <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16
            }}>
                {[1, 2, 3].map(i => (
                    <article key={i} style={{ border: '1px solid #eee', borderRadius: 16, padding: 16 }}>
                        <div style={{ background: '#f5f5f5', aspectRatio: '16 / 9', borderRadius: 12, marginBottom: 12 }} />
                        <h3 style={{ margin: '4px 0' }}>Producto {i}</h3>
                        <p style={{ color: '#666', fontSize: 14 }}>Descripción breve del producto {i}.</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                            <strong>$ {i * 100000}</strong>
                            <button style={{
                                background: '#000', color: '#fff', border: 'none', borderRadius: 10,
                                padding: '8px 12px', cursor: 'pointer'
                            }}>Agregar</button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}