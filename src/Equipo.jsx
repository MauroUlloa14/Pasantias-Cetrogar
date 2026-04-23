import React from 'react';
import fotoOmar from './assets/Omar.png'
import fotoAlejo from './assets/Alejo.png'
import fotoEmanuel from './assets/Emanuel.png'
import fotoEmiliano from './assets/Emiliano.png'
import fotoGerman from './assets/German.png'
import fotoMartina from './assets/Martina.png'
import fotoMauro from './assets/Mauro.png'
import fotoRamiro from './assets/Ramiro.png'
import fotoRomina from './assets/Romina.png'
import fotoViviana from './assets/Viviana.png'
import svgGerente from './assets/gerente.svg'

const datosEquipo = {
  gerente: { 
    nombre: "Omar Alaniz",
    svgGerente ,
    cargo: "Gerente General", 
    sucursal: "Sucursal 153",
    foto: fotoOmar,
    descripcion: "Lidera la operación y estrategia de ventas de la sucursal."
  },
  miembrosSecundarios: [
    { nombre: "Emiliano Rodriguez", rol: "Vendedor", foto: fotoEmiliano }, // 4 personas
    { nombre: "Viviana Ruarte", rol: "Vendedora", foto: fotoViviana },
    { nombre: "Romina Rinaldi", rol: "Vendedora", foto: fotoRomina },
    { nombre: "Emanuel Maiore", rol: "Vendedor", foto: fotoEmanuel },
    
    { nombre: "Mauro Ulloa", rol: "Operario", foto: fotoMauro }, // 3 personas
    { nombre: "Ramiro Soria", rol: "Operario", foto: fotoRamiro },
    { nombre: "Alejo Morales", rol: "Operario", foto: fotoAlejo },
    
    { nombre: "Martina Mendez", rol: "Cajera", foto: fotoMartina }, // 2 personas
    { nombre: "German Pulin", rol: "Cajero", foto: fotoGerman },
  ]
};

// ----------------------------------------------------
// 2. Componente de Tarjeta de Miembro
// ----------------------------------------------------
const MiembroCard = ({ nombre, rol, foto }) => (
  <div className="miembro-item">
    <div className="foto-contenedor">
    <img src={foto} alt={nombre} className="foto-miembro" />
    </div>
    <p className="miembro-nombre">{nombre}</p>
    <p className="miembro-rol">{rol}</p>
  </div>
);


// ----------------------------------------------------
// 3. Componente Principal (Equipo.jsx)
// ----------------------------------------------------
export default function Equipo() {
  const { gerente, miembrosSecundarios } = datosEquipo;

  // Dividimos el array combinado en los grupos deseados: 4, 3, 2
  const fila4 = miembrosSecundarios.slice(0, 4); 
  const fila3 = miembrosSecundarios.slice(4, 7); 
  const fila2 = miembrosSecundarios.slice(7, 9); 

  return (
    <section id="equipo">
      <h2 className="titulo-seccion">Conoce a Nuestro Equipo</h2>

      {/* ============== 1. GERENTE (Bloque Principal) ============== */}
      {/* El estilo de este bloque lo hará ancho y centrado (ver CSS) */}
      <div className="tarjeta-gerente">
        <div className="foto-gerente-contenedor">
          <img src={gerente.foto} alt={gerente.nombre} className="foto-gerente" />
          </div> 
        <div className="info-gerente">
          <h3>{gerente.nombre}</h3>
          <p className="cargo-principal">{gerente.cargo} - {gerente.sucursal}</p>
          <p className="descripcion-gerente">{gerente.descripcion}</p>
        </div>
      </div>

      {/* ============== 2. FILAS DE MIEMBROS SECUNDARIOS (4, 3, 2) ============== */}
      <div className="contenedor-miembros-secundarios">
        
        {/* Fila de 4 miembros */}
        <div className="miembros-fila fila-4">
          {fila4.map((miembro, index) => (
            <MiembroCard key={index} nombre={miembro.nombre} rol={miembro.rol} foto={miembro.foto} />
          ))}
        </div>

        {/* Fila de 3 miembros */}
        <div className="miembros-fila fila-3">
          {fila3.map((miembro, index) => (
            <MiembroCard key={index} nombre={miembro.nombre} rol={miembro.rol} foto={miembro.foto} />
          ))}
        </div>

        {/* Fila de 2 miembros */}
        <div className="miembros-fila fila-2">
          {fila2.map((miembro, index) => (
            <MiembroCard key={index} nombre={miembro.nombre} rol={miembro.rol} foto={miembro.foto}/>
          ))}
        </div>
        
      </div>
    </section>
  );
}

