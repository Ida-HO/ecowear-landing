/**
 * @file App.jsx
 * @description Componente Raíz de la Aplicación (Orquestador Central).
 * Coordina la composición jerárquica de la interfaz y administra la persistencia temporal.
 */
import { useState } from "react";
import { PRODUCTOS_DB } from "./data/products";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Promotions from "./components/Promotions";
import CategoryFilter from "./components/CategoryFilter";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import VideoModal from "./components/VideoModal";
import FAQAccordion from "./components/FAQAccordion";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("Todos");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const addToCart = (product, quantity) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + quantity }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          qty: quantity,
        },
      ]);
    }
  };

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <>
      <Navbar totalItems={totalItems} />

      <Hero />

      <Promotions />

      <main className="container py-5">

        <h2
          id="catalogo"
          className="text-center fw-bold mb-4"
        >
          Nuestro Catálogo Ecológico
        </h2>

        <CategoryFilter
          category={category}
          setCategory={setCategory}
        />

        <ProductGrid
          productos={PRODUCTOS_DB}
          category={category}
          onOpenModal={setSelectedProduct}
        />

      </main>

      <FAQAccordion />

      <ContactForm />

      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      <VideoModal />
    </>
  );
}
