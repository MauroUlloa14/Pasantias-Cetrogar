import React from "react";
import fotoSucursal from "./assets/sucursal.webp";


export default function SobreCetrogar() {
  return (
    <section id="sobre-cetrogar" className="section-info">
      <h2 className="titulo-seccion">Nuestra Trayectoria</h2>
      
      <div className="layout-sobre">
        <div className="columna-imagen">
          <img src={fotoSucursal} alt="Sucursal Cetrogar" className="img-principal-sucursal" />
          <div className="badge-experiencia">
            <span className="años">40+</span>
            <span className="texto">Años de Historia</span>
          </div>
        </div>

        <div className="columna-texto">
          <h3>Líderes en el mercado argentino</h3>
          <p>
            Desde nuestra fundación en 1980 en Chaco, hemos crecido con una misión clara: 
            <strong> mejorar la calidad de vida de nuestros clientes</strong> brindando acceso 
            a lo último en tecnología y artículos para el hogar.
          </p>
          
          <div className="grid-stats">
            <div className="stat-item">
              <h4>100+</h4>
              <p>Sucursales</p>
            </div>
            <div className="stat-item">
              <h4>17</h4>
              <p>Provincias</p>
            </div>
            <div className="stat-item">
              <h4>2000+</h4>
              <p>Colaboradores</p>
            </div>
          </div>

          <p className="texto-secundario">
            Nuestro compromiso es continuar superándonos para ofrecer servicios de excelencia 
            en cada rincón del país, respaldados por una logística propia y atención personalizada.
          </p>
        </div>
      </div>
    </section>
  );

};
