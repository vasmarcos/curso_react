import React from 'react'
import CartWidget from './CartWidget.jsx'


export default function NavBar({ brand = 'Mi Tienda' }) {
    const links = [
        { href: '#inicio', label: 'Inicio' },
        { href: '#bicis', label: 'Bicis' },
        { href: '#indumentaria', label: 'Indumentaria' },
        { href: '#equipamiento', label: 'Equipamiento' },
        { href: '#servicios', label: 'Servicios' },
        { href: '#contactanos', label: 'Contactanos' },
    ]


    return (
        <header style={{
            position: 'sticky', top: 0, zIndex: 50,
            background: '#fff', borderBottom: '1px solid #eee'
        }}>
            <nav style={{
                maxWidth: 1120, margin: '0 auto', height: 64,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '0 16px'
            }}>
                {/* Logo / Marca */}
                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: 'inherit' }}>
                    <span style={{ fontSize: 20, fontWeight: 700 }}>{brand}</span>
                </a>


                {/* Enlaces de navegación */}
                <ul style={{ display: 'flex', gap: 16, listStyle: 'none', margin: 0, padding: 0 }}>
                    {links.map(l => (
                        <li key={l.label}>
                            <a href={l.href} style={{ color: '#333', textDecoration: 'none' }}>{l.label}</a>
                        </li>
                    ))}
                </ul>


                {/* CartWidget se renderiza dentro de NavBar */}
                <CartWidget count={2} onClick={() => alert('Ir al carrito (TODO)')} />
            </nav>
        </header>
    )
}