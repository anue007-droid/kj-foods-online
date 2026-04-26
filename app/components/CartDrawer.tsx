"use client"

import { useCart } from "../context/CartContext"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

// ✅ Define proper type
type CartItem = {
  name: string
  price: number
  qty: number
  image: string
}

export default function CartDrawer() {
  const {
    cart = [],
    isCartOpen,
    closeCart,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useCart()

  // ✅ FIXED (TypeScript safe)
  const total = cart.reduce((sum: number, item: CartItem) => {
    return sum + item.price * item.qty
  }, 0)

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black backdrop-blur-sm z-40"
          />

          {/* DRAWER */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35 }}
            className="fixed top-0 right-0 h-full w-full sm:w-96 bg-gray-900 text-white shadow-2xl z-50 flex flex-col"
          >
            {/* HEADER */}
            <div className="p-5 flex justify-between items-center border-b border-gray-700">
              <h2 className="text-xl font-bold">🛒 Your Cart</h2>
              <button
                onClick={closeCart}
                className="text-lg hover:text-red-400"
              >
                ✖
              </button>
            </div>

            {/* ITEMS */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center mt-20">
                  <p className="text-gray-400 mb-4">
                    Your cart is empty 🛒
                  </p>
                  <button
                    onClick={closeCart}
                    className="bg-yellow-500 px-5 py-2 rounded-lg text-black"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item: CartItem, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-800 p-4 rounded-xl flex gap-3 items-center"
                  >
                    {/* IMAGE */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />

                    {/* DETAILS */}
                    <div className="flex-1">
                      <p className="font-semibold">{item.name}</p>

                      <p className="text-yellow-400">
                        ₹{item.price * item.qty}
                      </p>

                      {/* QTY CONTROL */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => decreaseQty(item.name)}
                          className="bg-red-500 px-2 rounded hover:bg-red-600"
                        >
                          -
                        </button>

                        <span>{item.qty}</span>

                        <button
                          onClick={() => increaseQty(item.name)}
                          className="bg-green-500 px-2 rounded hover:bg-green-600"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() => removeItem(item.name)}
                      className="text-red-400 hover:text-red-600"
                    >
                      ✖
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* FOOTER */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-700 bg-gray-900 sticky bottom-0">
                <div className="flex justify-between items-center mb-4">
                  <span>Total</span>
                  <span className="text-green-400 font-bold text-lg">
                    ₹{total}
                  </span>
                </div>

                <Link href="/cart">
                  <button
                    onClick={closeCart}
                    className="w-full bg-yellow-500 text-black py-3 rounded-lg mb-2 hover:bg-yellow-600 transition"
                  >
                    View Cart
                  </button>
                </Link>

                <Link href="/cart">
                  <button
                    onClick={closeCart}
                    className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition"
                  >
                    Proceed to Checkout →
                  </button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}