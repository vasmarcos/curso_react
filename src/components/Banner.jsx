export default function Banner({
  title = 'Caleta Bike Shop',
  text = 'Bicicletas, indumentaria y equipamiento.',
  img = 'https://vasmarcos.github.io/caleta-bikeshop/img/slidebar/slide-02.jpeg',
  height // opcional: si lo pasás, actúa como tope superior
}) {
  // Altura compacta (móvil → desktop). Si pasás `height`, lo usamos como tope.
  const bannerHeight = height
    ? `clamp(140px, 26vh, ${height}px)`
    : 'clamp(140px, 26vh, 320px)';

  return (
    <section
      role="img"
      aria-label={`${title} – ${text}`}
      style={{
        position: 'relative',
        width: '100%',
        height: bannerHeight,        
        backgroundImage: `linear-gradient(0deg, rgba(0,0,0,.45), rgba(0,0,0,.1)), url(${img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overflow: 'hidden',
        display: 'grid',
        alignItems: 'end',
        padding: 'clamp(12px, 3vw, 24px)', // padding más chico
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: 'min(720px, 92%)' }}>
        <h1
          style={{
            color: '#fff',
            margin: 0,
            fontWeight: 800,
            lineHeight: 1.05,
            fontSize: 'clamp(20px, 3.8vw, 36px)',
            textShadow: '0 2px 12px rgba(0,0,0,.6)'
          }}
        >
          {title}
        </h1>
        <p
          style={{
            color: '#fff',
            marginTop: 6,
            marginBottom: 0,
            fontSize: 'clamp(13px, 2vw, 16px)'
          }}
        >
          {text}
        </p>
      </div>
    </section>
  );
}


