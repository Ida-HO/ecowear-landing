/**
 * @component CategoryFilter
 * @description Barra de filtrado interactiva para el catálogo de la tienda.
 * Recibe la categoría seleccionada actualmente y muta el estado síncronamente mediante props,
 * lo que gatilla el re-renderizado del catálogo sin refrescar el navegador.
 */
export default function CategoryFilter({ category, setCategory }) {
  const categories = ["Todos", "Hombre", "Mujer"];

  return (
    <div className="d-flex justify-content-center gap-2 mb-4">
      {categories.map(cat => (
        <button
          key={cat}
          className={`btn px-4 rounded-pill fw-semibold transition-all ${category === cat ? 'btn-success shadow' : 'btn-outline-secondary'}`}
          onClick={() => setCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
