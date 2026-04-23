export default function Ubicacion() {
  return (
    <div id="ubicacion" className="map-container">
        <h2 className="titulo-seccion">Donde Ubicarnos</h2>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3346.804267013793!2d-68.79031202432877!3d-32.98256547357837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e0d2b4455627d%3A0x3152790954ba2560!2sCetrogar!5e0!3m2!1ses!2sar!4v1765494978081!5m2!1ses!2sar"
        style={{ border: "0" }}
        allowFullScreen
        loading="lazy"
        title="Ubicación de la Sucursal Cetrogar Maipu"
      ></iframe>
    </div>
  );
}
