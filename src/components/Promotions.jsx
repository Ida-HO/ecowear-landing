/**
 * @component Promotions
 * @description Sección destacada para la exhibición de ofertas estacionales y beneficios de la marca.
 * Renderiza de forma atractiva las tarjetas de incentivo comercial (como envíos gratis o descuentos en primera compra),
 * optimizando la conversión y comunicando la identidad sustentable del retail circular.
 */
export default function Promotions() {
  return (
    <section id="promociones" className="bg-success text-white py-3 shadow-inner" style={{ scrollMarginTop: '75px' }}>
      <div className="container text-center d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-patch-check-fill fs-4 text-warning"></i>
          <span className="fw-bold text-uppercase tracking-wide">Campaña Sostenible de Julio:</span>
        </div>
        <p className="m-0 fs-5">
          Usa el cupón <strong className="bg-white text-success px-2 py-1 rounded">ECOWEAR2026</strong> y obtén un<strong>🏷️20% de descuento</strong> directo en tu primera compra.
        </p>
      </div>
    </section>
  )
}
