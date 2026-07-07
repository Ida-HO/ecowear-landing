/**
 * @component Hero
 * @description Banner principal de presentación visualizado en el primer renderizado de la página.
 * Contiene el título de la marca, una propuesta de valor de moda circular y un botón de llamado a la acción (CTA)
 * que redirige mediante un enlace interno al catálogo.
 */
export default function Hero() {
  return (
    <div className="bg-dark text-white text-center py-5 position-relative overflow-hidden" style={{ background: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200') center/cover no-repeat" }}>
      <div className="container py-5 my-3 position-relative" style={{ zIndex: 2 }}>
        <span className="badge bg-success px-3 py-2 text-uppercase mb-3 tracking-wider">Moda 100% Ética</span>
        <h1 className="display-3 fw-bold mb-3">Viste el Cambio que el Planeta Necesita</h1>
        <p className="lead text-light col-lg-7 mx-auto mb-4">
          Descubre nuestra colección exclusiva elaborada bajo estrictos estándares de comercio justo y materiales orgánicos certificados.
        </p>
        <a href="#catalogo" className="btn btn-success btn-lg px-5 fw-bold shadow">Explorar Catálogo</a>
      </div>
    </div>
  )
}
