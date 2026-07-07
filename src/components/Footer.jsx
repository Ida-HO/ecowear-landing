/**
 * @component Footer
 * @description Pie de página institucional y estático de EcoWear.
 * Contiene enlaces informativos, redes sociales ficticias y derechos reservados,
 * dando un cierre estético y semántico a la estructura HTML de la Landing Page.
 */
export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-4 pb-3 border-top border-secondary">
      <div className="container text-center">
        <div className="row justify-content-center align-items-center g-3">
          <div className="col-12 col-md-6 text-md-start">
            <span className="fw-bold text-success fs-5">EcoWear Chile</span>
            <p className="small text-muted m-0 mt-1">Desarrollo Web</p>
          </div>
          <div className="col-12 col-md-6 text-md-end">
            <p className="small text-muted m-0"></p>
            <p className="small text-muted m-0">&copy; {new Date().getFullYear()} EcoWear</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
