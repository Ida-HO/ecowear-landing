/**
 * @component ProductGrid
 * @description Contenedor lógico que administra la visualización en cuadrícula del catálogo.
 * Aplica un filtro `.filter()` al arreglo original de productos basado en la categoría seleccionada,
 * y mapea mediante `.map()` los elementos resultantes hacia componentes 'ProductCard'.
 */
import ProductCard from './ProductCard'

export default function ProductGrid({ productos, category, onOpenModal }) {
  const filtered = category === "Todos" 
    ? productos 
    : productos.filter(p => p.category === category);

  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
      {filtered.map(product => (
        <div className="col" key={product.id}>
          <ProductCard product={product} onOpenModal={onOpenModal} />
        </div>
      ))}
    </div>
  )
}
