/**
 * @file products.js
 * @description Capa de persistencia local indexada en memoria (Mock Database).
 * Define y exporta el arreglo constante `PRODUCTOS_DB` que alimenta la grilla de productos,
 * estructurando objetos estándar con llaves id, name, price, category, desc e img.
 */
export const PRODUCTOS_DB = [
  {
    id: 1,
    name: "Polera M/L Hombre",
    price: 14990,
    category: "Hombre",
    desc: "Confeccionada con algodón 100% orgánico certificado. Ideal para media estación.",
    img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHZlc3RpZG98ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 2,
    name: "Vestido M/L",
    price: 24990,
    category: "Mujer",
    desc: "Vestido sustentable y de caída fluida. Diseñado bajo estándares de economía circular.",
    img: "https://images.unsplash.com/photo-1682802739047-24fa5d983e71?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fHZlc3RpZG9zfGVufDB8fDB8fHww"
  },
  {
    id: 3,
    name: "Jeans Hombre",
    price: 29990,
    category: "Hombre",
    desc: "Pantalón de mezclilla premium creado a partir de fibras recicladas y consumo reducido de agua.",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    name: "Polerón Mujer",
    price: 19990,
    category: "Mujer",
    desc: "Polerón oversize térmico de cáñamo ecológico y algodón recuperado.",
    img: "https://media.istockphoto.com/id/2224302654/es/foto/coloridas-sudaderas-con-capucha-cuelgan-en-la-tienda.webp?a=1&b=1&s=612x612&w=0&k=20&c=nmYQIBaEu_npfkuBZ-RtVwQCCiybnglrrsS9OCf3wpA="
  }
];