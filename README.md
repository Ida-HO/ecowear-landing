# EcoWear - Tienda de Moda Sostenible 🌿

EcoWear es una aplicación web SPA (Single Page Application) interactiva desarrollada con **React** y **Vite**, estilizada mediante **Bootstrap**. El proyecto representa una plataforma de comercio electrónico enfocada en la moda circular y ecológica, priorizando principios de diseño limpio, modularidad y separación de responsabilidades.

## 🚀 Características Principales
- **Catálogo Dinámico:** Renderizado automatizado de productos a partir de una base de datos local parametrizada.
- **Filtrado por Categorías:** Sistema interactivo para segmentar el catálogo de productos en tiempo real sin recargar la página.
- **Gestión de Estado Centralizada:** Implementación de un Custom Hook para abstraer la lógica comercial del carrito de compras.
- **Componentes Modulares:** Interfaz dividida en secciones independientes y reutilizables (Hero, Navbar, Grid, Modals, Accordion).
- **Diseño Responsivo:** Interfaz adaptada a dispositivos móviles y escritorio usando clases nativas de Bootstrap.

## 🛠️ Arquitectura y Tecnologías Utilizadas
- **Frontend Core:** React 18+ (Hooks: `useState`, `useMemo` / `useEffect`).
- **Entorno de Desarrollo:** Vite (Compilación optimizada y carga ultra rápida).
- **Diseño y Estilos:** Bootstrap 5 (Framework CSS) y custom CSS para detalles de marca.
- **Estructura del Proyecto (SoC):**
  - `src/components/`: Componentes de la interfaz visual (Presentacionales).
  - `src/hooks/`: Lógica de negocio y control de estados globales desacoplados.
  - `src/data/`: Persistencia de datos local e indexación del catálogo.

## 🔧 Instalación y Ejecución Local

Este proyecto utiliza **pnpm** como gestor de paquetes (también puedes usar `npm` o `yarn`).

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/Ida-HO/ecowear-landing.git](https://github.com/Ida-HO/ecowear-landing.git)