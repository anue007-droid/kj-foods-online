"use client"

import { useCart } from "./context/CartContext"
import CartDrawer from "./components/CartDrawer"
import { useState } from "react"
import { motion } from "framer-motion"

// ✅ UPDATED PRODUCTS (GROUPED)
const products = [
  {
    name: "Tuna Pickle",
    image: "/images/tuna100.jpg",
    variants: [
      { label: "100g", price: 150 },
      { label: "250g", price: 350 }
    ]
  },
  {
    name: "Vanjaram Pickle",
    image: "/images/vanjaram100.jpg",
    variants: [
      { label: "100g", price: 200 },
      { label: "250g", price: 380 }
    ]
  },
  {
    name: "Shrimp Pickle",
    image: "/images/shrimp100.jpg",
    variants: [
      { label: "100g", price: 220 },
      { label: "250g", price: 360 }
    ]
  }
]

export default function Home() {
  const { addToCart, cart, openCart } = useCart()

  const [showToast, setShowToast] = useState(false)
  const [showLogo, setShowLogo] = useState(false)

  // ✅ NEW STATES (for variant popup)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [selectedVariant, setSelectedVariant] = useState<any>(null)

  const handleAdd = (item: any) => {
    addToCart(item)
    if (openCart) openCart()

    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* 🔷 LOGO POPUP */}
      {showLogo && (
        <div
          onClick={() => setShowLogo(false)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999]"
        >
          <img
            src="/images/kjlogo.png"
            alt="Logo Large"
            className="w-[300px] rounded-xl"
          />
        </div>
      )}

      {/* 🔷 VARIANT POPUP */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999]"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-gray-900 p-6 rounded-xl w-[90%] max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">
              {selectedProduct.name}
            </h2>

            <div className="space-y-2 mb-4">
              {selectedProduct.variants.map((variant: any, i: number) => (
                <div
                  key={i}
                  onClick={() => setSelectedVariant(variant)}
                  className={`p-3 rounded-lg cursor-pointer border ${
                    selectedVariant?.label === variant.label
                      ? "bg-yellow-500 text-black"
                      : "border-gray-600"
                  }`}
                >
                  {variant.label} - ₹{variant.price}
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                handleAdd({
                  name: `${selectedProduct.name} (${selectedVariant.label})`,
                  price: selectedVariant.price,
                  image: selectedProduct.image
                })
                setSelectedProduct(null)
              }}
              className="w-full bg-green-500 py-3 rounded-lg hover:bg-green-600"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-6 py-4 bg-black/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800">

        <div className="flex items-center gap-3">

          <img 
            src="/images/kjlogo.png"
            alt="KJ Foods Logo"
            onClick={() => setShowLogo(true)}
            className="h-16 w-16 cursor-pointer rounded-full object-cover border-2 border-green-500 bg-white shadow-md hover:scale-110 transition"
          />

          <div>
            <h1 className="text-lg font-bold text-yellow-400">KJ Foods</h1>
            <p className="text-sm text-green-400">Taste the Purity. Feel the Love.</p>
          </div>
        </div>

        <div onClick={openCart} className="relative cursor-pointer">
          <div className="text-2xl bg-gray-800 p-3 rounded-full hover:bg-yellow-500 hover:text-black transition shadow-lg">
            🛒
          </div>

          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 px-2 py-1 text-xs rounded-full">
              {cart.length}
            </span>
          )}
        </div>

      </div>

      {/* HERO */}
      <div
        className="relative h-[95vh] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/85"></div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl px-6"
        >

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-wide">
            <span className="text-yellow-400">KJ</span> Foods
          </h1>

          <h2 className="text-2xl md:text-3xl text-yellow-400 mb-4 font-semibold">
            Homemade With Love ❤️
          </h2>

          <p className="text-gray-200 mb-6 text-lg leading-relaxed">
            Authentic Kerala Style Pickles & Homemade Foods  
            Made with Fresh Ingredients & Traditional Recipes
          </p>

        </motion.div>
      </div>

      {/* PRODUCTS */}
      <section id="products" className="p-10 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-900 p-4 rounded-xl shadow-lg"
          >

            <img 
              src={item.image} 
              className="w-full h-44 rounded-lg object-cover"
              alt={item.name}
            />

            <h2 className="mt-3 font-semibold text-lg">{item.name}</h2>

            <button
              onClick={() => {
                setSelectedProduct(item)
                setSelectedVariant(item.variants[0])
              }}
              className="mt-3 w-full bg-yellow-500 px-5 py-2 rounded-lg hover:bg-yellow-600 transition"
            >
              Select Options
            </button>

          </motion.div>
        ))}
      </section>

      {/* FLOATING CART */}
      <div
        onClick={openCart}
        className="fixed bottom-6 right-6 bg-green-500 px-5 py-3 rounded-full shadow-xl cursor-pointer flex gap-2 z-50 hover:bg-green-600 transition"
      >
        🛒 {cart.length}
      </div>

      {/* TOAST */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-24 right-6 bg-black px-4 py-2 rounded-lg shadow-lg"
        >
          ✅ Item added to cart
        </motion.div>
      )}

      <CartDrawer />

    </main>
  )
}