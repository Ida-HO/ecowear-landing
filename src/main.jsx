/**
 * @file main.jsx
 * @description Punto de entrada principal e inicializador de JavaScript en el navegador.
 * Se encarga de capturar el nodo raíz del DOM HTML (`#root`) e inyectar el árbol de componentes de React 
 * mediante `ReactDOM.createRoot` bajo la capa estricta de validación `StrictMode`.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
