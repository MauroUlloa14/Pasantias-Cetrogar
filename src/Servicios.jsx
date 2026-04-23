export default function Servicios() {
  const categorias = [
    { 
      nombre: "Tecnología", 
      link: "https://www.cetrogar.com.ar/tecnologia.html",
      svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
    },
    { 
      nombre: "Hogar", 
      link: "https://www.cetrogar.com.ar/electrodomesticos.html",
      svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    },
{ 
  nombre: "Motos", 
  link: "https://cetrogarmotos.com.ar/",
 
  svg: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      
      <path d="M20 14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM4 14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
      <path d="M19.33 12.06l-1.46-2.92c-.22-.44-.67-.72-1.16-.72h-1.71l-1.5-3h-1c-.55 0-1 .45-1 1s.45 1 1 1h.21l1 2h-4.32c-.19 0-.37.06-.52.16L5.3 12.08c-.76.51-1.3 1.28-1.54 2.17l-.14.5c.37-.17.78-.25 1.2-.25.88 0 1.66.58 1.92 1.42l.14.48c.15-.05.32-.1.5-.1h7c.18 0 .35.05.5.1l.14-.48c.26-.84 1.04-1.42 1.92-1.42.42 0 .83.08 1.2.25l-.14-.5c-.24-.89-.78-1.66-1.54-2.17z" />
      <path d="M8.5 11h6c.28 0 .5-.22.5-.5s-.22-.5-.5-.5h-6c-.28 0-.5.22-.5.5s.22.5.5.5z" />
    </svg>
  )
},
    { 
      nombre: "Climatización", 
      link: "https://www.cetrogar.com.ar/electrodomesticos/climatizacion.html/",
      svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="20" y1="12" x2="4" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="4.93" y1="19.07" x2="19.07" y2="4.93"/></svg>
    }
  ];

  return (
    <section id="servicios" className="servicios-section">
      <h2 className="titulo-seccion">Nuestras Categorías</h2>
      <div className="servicios-grid">
        {categorias.map((cat, i) => (
          <a 
            key={i} 
            href={cat.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="servicio-card"
          >
            <div className="servicio-icono-container">
                {cat.svg}
            </div>
            <h3>{cat.nombre}</h3>
            <div className="boton-comprar-flecha">
              <span>Ver productos</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}