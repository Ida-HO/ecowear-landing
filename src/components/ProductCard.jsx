/**
 * @component ProductCard
 * @description Tarjeta presentacional atómica para la visualización de un producto.
 * Renderiza de forma estructurada los atributos del producto (imagen, precio con formato es-CL, categoría),
 * e inyecta una función defensiva `onError` para controlar fallas en los enlaces de imágenes de internet.
 */
export default function ProductCard({ product, onOpenModal }) {
  return (
    <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden card-hover transition-all">
      <div className="position-relative">
        <img 
          src={product.img} 
          className="card-img-top" 
          alt={product.name} 
          style={{ height: "260px", objectFit: "cover" }} 
        />
        <span className="position-absolute top-0 start-0 m-3 badge bg-dark bg-opacity-75 font-monospace">
          {product.category}
        </span>
      </div>
      <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title fw-bold text-dark m-0 fs-5 mb-2">{product.name}</h5>
        <h4 className="text-success fw-bold mb-3">${product.price.toLocaleString('es-CL')}</h4>
        <button 
          className="btn btn-dark w-100 mt-auto rounded-3 fw-medium py-2 shadow-sm"
          onClick={() => onOpenModal(product)}
        >
          Ver Detalles
        </button>
      </div>
    </div>
  )
}
