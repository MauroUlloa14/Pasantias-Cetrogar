export default function Header(){
    //////////////////LOGICA

   return(
        <header className="header-item">
          <div className="container header-flex">
            {/* Lado Izquierdo */}
            <div className="header-left">
                <h1>SUCURSAL 153</h1>
            </div>
            
            {/* Lado Central */}
            <div className="header-center">
                <img 
                    src="https://www.cetrogar.com.ar/static/version1766083974/frontend/Cetrogar/default/es_AR/images/logo.svg" 
                    alt="Cetrogar Logo" 
                    className="logo-principal" 
                />
            </div>

            {/* Lado Derecho */}
            <div className="header-right">
                <nav className="li-items">
                    <a href="#sobre-cetrogar">Sobre Cetrogar</a>
                    <a href="#servicios">Servicios</a>
                    <a href="#equipo">Equipo</a>
                    <a href="#contactanos">Contactanos</a>
                    <a href="#ubicacion">Ubicacion</a>
                    
                </nav>
            </div>
          </div>
        </header>
    )
}