import React, { useState } from 'react';

export default function Contactanos() {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        mensaje: ''
    });

    // Reemplaza este número por el tuyo (sin el + y con el código de país)
    // Ejemplo para Argentina: 54911...
    const MI_NUMERO = "5491123456789"; 

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const enviarWhatsApp = (e) => {
        e.preventDefault();

        // Creamos el texto del mensaje
        const texto = `*Nueva Consulta desde la Web*%0A%0A` +
                      `*Nombre:* ${formData.nombre}%0A` +
                      `*Email:* ${formData.email}%0A` +
                      `*Teléfono:* ${formData.telefono}%0A` +
                      `*Consulta:* ${formData.mensaje}`;

        // Generamos el enlace de WhatsApp
        const url = `https://wa.me/${MI_NUMERO}?text=${texto}`;

        // Abrimos el enlace en una pestaña nueva
        window.open(url, '_blank');
        
        // Opcional: Limpiar el formulario
        setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
    };

    return (
        <section id="contactanos" className="seccion-formulario">
            <h2 className="titulo-seccion">Envíanos un mensaje</h2>
            <p className="subtitulo-form">Completa el formulario y te responderemos por WhatsApp al instante.</p>
            
            <form className="formulario-contacto" onSubmit={enviarWhatsApp}>
                <div className="grupo-input">
                    <label>Nombre Completo</label>
                    <input 
                        type="text" 
                        name="nombre" 
                        value={formData.nombre} 
                        onChange={handleChange} 
                        placeholder="Escribe tu nombre" 
                        required 
                    />
                </div>

                <div className="fila-inputs">
                    <div className="grupo-input">
                        <label>Correo Electrónico</label>
                        <input 
                            type="email" 
                            name="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            placeholder="ejemplo@correo.com" 
                            required 
                        />
                    </div>
                    <div className="grupo-input">
                        <label>Teléfono</label>
                        <input 
                            type="tel" 
                            name="telefono" 
                            value={formData.telefono} 
                            onChange={handleChange} 
                            placeholder="Tu número de contacto" 
                            required
                        />
                    </div>
                </div>

                <div className="grupo-input">
                    <label>¿En qué podemos ayudarte?</label>
                    <textarea 
                        name="mensaje" 
                        value={formData.mensaje} 
                        onChange={handleChange} 
                        placeholder="Escribe tu consulta aquí..." 
                        rows="4" 
                        required
                    ></textarea>
                </div>

                <button type="submit" className="boton-enviar-wa">
                    Enviar a WhatsApp 📱
                </button>
            </form>
        </section>
    );
}