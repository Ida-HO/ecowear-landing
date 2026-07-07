/**
 * @component FAQAccordion
 * @description Sección de Preguntas Frecuentes interactiva utilizando el acordeón de Bootstrap.
 * Resuelve dudas comunes sobre el impacto ecológico, envíos y devoluciones de la tienda,
 * optimizando la experiencia de usuario (UX).
 */
import { useState } from 'react'

export default function FAQAccordion() {
  const [activeId, setActiveId] = useState(null);

  const faqs = [
    { id: 1, q: "¿Cómo garantizan que la ropa sea 100% ecológica?", a: "Todas nuestras telas poseen certificaciones internacionales GOTS (Global Organic Textile Standard) que garantizan que el cultivo está completamente libre de químicos y pesticidas." },
    { id: 2, q: "¿Qué significa que la tienda sea Fair Trade?", a: "Aseguramos que cada persona involucrada en la cadena de valor textil reciba remuneraciones éticas, trabaje bajo condiciones seguras y no exista explotación de ningún tipo." },
    { id: 3, q: "¿Tienen despacho sustentable dentro de Chile?", a: "Sí, todos nuestros empaques son de cartón reciclado y bolsas compostables hechas de almidón de maíz. Neutralizamos la huella de carbono de nuestros envíos mensuales." }
  ];

  return (
    <section id="sostenibilidad" className="bg-light py-5 border-top border-bottom">
      <div className="container" style={{ maxWidth: "750px" }}>
        <h2 className="text-center fw-bold text-dark mb-4">Compromiso de Sostenibilidad</h2>
        <div className="accordion id='ecoAccordion'">
          {faqs.map(faq => (
            <div className="accordion-item shadow-sm border-0 mb-2 rounded-3 overflow-hidden" key={faq.id}>
              <h2 className="accordion-header">
                <button 
                  className={`accordion-button fw-semibold text-dark ${activeId === faq.id ? 'bg-success bg-opacity-10 text-success' : 'collapsed'}`} 
                  type="button"
                  onClick={() => setActiveId(activeId === faq.id ? null : faq.id)}
                >
                  {faq.q}
                </button>
              </h2>
              <div className={`accordion-collapse collapse ${activeId === faq.id ? 'show' : ''}`}>
                <div className="accordion-body text-muted bg-white">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
