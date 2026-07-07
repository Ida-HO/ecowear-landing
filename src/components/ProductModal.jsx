/**
 * @component ProductModal
 * @description Ventana emergente (Modal) encargada de detallar la ficha técnica de un producto.
 * Permite al usuario interactuar seleccionando cantidades numéricas mediante un contador de estado interno
 * antes de despachar el producto al carrito de compras global con la función `onAddToCart`.
 */
import { useState } from 'react'

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="modal fade show d-block animate__animated animate__fadeIn" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} role="dialog">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 rounded-4 shadow-lg">
          <div className="modal-header border-bottom-0 p-4 pb-0">
            <h4 className="modal-title fw-bold text-dark">{product.name}</h4>
            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
          </div>
          <div className="modal-body p-4 text-center">
            <img 
              src={product.img} 
              className="img-fluid rounded-4 mb-4 shadow-sm" 
              alt={product.name} 
              style={{ maxHeight: "260px", width: "100%", objectFit: "cover" }} 
            />
            <p className="text-muted mb-4 px-2 fs-6 leading-relaxed">{product.desc}</p>
            <h3 className="text-success fw-bold mb-4">${product.price.toLocaleString('es-CL')}</h3>
            
            <div className="d-flex justify-content-center align-items-center gap-3 bg-light p-2 rounded-pill mx-auto mb-2" style={{ maxWidth: "160px" }}>
              <button 
                className="btn btn-white shadow-sm btn-sm rounded-circle fw-bold" 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >-</button>
              <span className="fw-bold fs-5 px-2">{quantity}</span>
              <button 
                className="btn btn-white shadow-sm btn-sm rounded-circle fw-bold" 
                onClick={() => setQuantity(quantity + 1)}
              >+</button>
            </div>
          </div>
          <div className="modal-footer border-top-0 p-4 pt-0 gap-2">
            <button type="button" className="btn btn-secondary flex-grow-1 py-2 rounded-3" onClick={onClose}>Cancelar</button>
            <button 
              type="button" 
              className="btn btn-success flex-grow-1 py-2 rounded-3 fw-bold"
              onClick={() => {
                onAddToCart(product, quantity);
                onClose();
              }}
            >
              Agregar ({quantity})
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
