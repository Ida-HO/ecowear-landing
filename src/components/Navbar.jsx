/**
 * @component Navbar
 * @description Barra de navegación global ubicada en la cabecera del sitio.
 * Implementa el logotipo de la marca, accesos directos semánticos y un indicador dinámico del carrito,
 * reflejando en tiempo real el valor acumulado en la prop `totalItems`.
 */
import { useState } from 'react'

export default function Navbar({ totalItems }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold text-success" href="#">
          <i className="bi bi-recycle me-2"></i>EcoWear
        </a>
        
        <div className="position-relative order-lg-last ms-3 me-2">
          <i className="bi bi-bag-heart fs-4 text-white"></i>
          {totalItems > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success animate__animated animate__bounceIn">
              {totalItems}
            </span>
          )}
        </div>

        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#catalogo" onClick={() => setIsOpen(false)}>Catálogo</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#promociones" onClick={() => setIsOpen(false)}>Promociones</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#sostenibilidad" onClick={() => setIsOpen(false)}>Sostenibilidad</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contacto" onClick={() => setIsOpen(false)}>Contacto</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
