/**
 * @component ContactForm
 * @description Formulario de contacto responsivo de la plataforma.
 * Captura las interacciones y mensajes de los usuarios mediante el manejo de eventos,
 * validando los campos antes de simular el envío de datos de soporte.
 */
import { useState } from 'react'

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [validated, setValidated] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (email.trim() === "" || !email.includes("@")) {
      setValidated(true);
      setShowSuccess(false);
    } else {
      setValidated(false);
      setShowSuccess(true);
      setEmail("");
    }
  };

  return (
    <section id="contacto" className="container py-5" style={{ maxWidth: "600px" }}>
      <div className="card p-4 shadow-sm border-0 rounded-4 bg-white">
        <h4 className="fw-bold text-center text-dark mb-2">Únete a la Revolución Verde</h4>
        <p className="text-muted text-center small mb-4">Suscríbete a nuestro newsletter y entérate de lanzamientos exclusivos y campañas de reforestación.</p>
        
        <form onSubmit={handleFormSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label fw-medium text-secondary">Correo Electrónico</label>
            <input 
              type="email" 
              className={`form-control form-control-lg rounded-3 ${validated && "is-invalid"}`}
              placeholder="nombre@correo.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            {validated && (
              <div className="invalid-feedback">
                Por favor, ingresa una dirección de correo electrónico válida (Debe contener @).
              </div>
            )}
          </div>
          <button className="btn btn-success btn-lg w-100 rounded-3 fw-bold shadow-sm" type="submit">
            Inscribirse Ahora
          </button>
        </form>

        {showSuccess && (
          <div className="alert alert-success d-flex align-items-center mt-3 mb-0 py-2 px-3 rounded-3 animate__animated animate__fadeIn" role="alert">
            <i className="bi bi-check-circle-fill me-2 fs-5"></i>
            <div>¡Suscripción completada! Revisa tu bandeja.</div>
          </div>
        )}
      </div>
    </section>
  )
}
