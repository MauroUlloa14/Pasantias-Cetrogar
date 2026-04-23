export default function Footer(){
    //////////////////LOGICA

    return(
       <footer className="main-footer">
            <div className="footer-content">
                <div className="footer-logo">
                    <h2>SUCURSAL 153</h2>
                    <p>Compromiso y trayectoria desde 1980.</p>
                </div>
                <div className="footer-copy">
                    &copy; {new Date().getFullYear()} Cetrogar - Todos los derechos reservados.
                </div>
                <p>Proyecto realizado por Mauro Ulloa</p>
            </div>
        </footer>
    )
}