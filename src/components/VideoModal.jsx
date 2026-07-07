/**
 * @component VideoModal
 * @description Ventana emergente opcional para material audiovisual promocional de la tienda.
 * Encapsula la inserción responsiva (16:9) de reproductores externos integrados
 * para apoyar la campaña de marketing ecológico.
 */
import { useState, useEffect } from "react";

export default function VideoModal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      style={{
        backgroundColor: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(5px)",
        zIndex: 1060,
      }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 rounded-4 shadow-lg bg-dark text-white">

          <div className="modal-header border-bottom-0">

            <h5 className="modal-title fw-bold text-success">
              🎥 Manifiesto EcoWear 2026
            </h5>

            <button
              className="btn-close btn-close-white"
              onClick={() => setShow(false)}
            ></button>

          </div>

          <div className="modal-body p-0">

            <div className="ratio ratio-16x9">

              <iframe
                src="https://www.youtube.com/embed/z5utbzg4xU8?autoplay=1"
                title="EcoWear"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>

            </div>

          </div>

          <div className="modal-footer border-top-0 justify-content-between">

            <small className="text-muted">
              Conoce el impacto de la moda sostenible.
            </small>

            <button
              className="btn btn-success"
              onClick={() => setShow(false)}
            >
              Ir a la tienda
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}
