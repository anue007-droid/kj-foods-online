"use client"

import { useCart } from "../context/CartContext"
import { useState } from "react"
import Link from "next/link"

export default function CartPage() {
  const { cart, increaseQty, decreaseQty, removeItem } = useCart()

  const [payment, setPayment] = useState("Cash on Delivery")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")

  const total = cart.reduce(
    (sum: number, item: any) => sum + item.price * item.qty,
    0
  )

  const shipping = 50
  const grandTotal = total + shipping

  const whatsappNumber = "919500636955"

  const isFormValid =
    name.trim() !== "" &&
    phone.length >= 10 &&
    address.trim() !== "" &&
    cart.length > 0

  const message = encodeURIComponent(
   
  const message = encodeURIComponent(
    `🛒 *NEW ORDER - KJ FOODS*\n\n` +
      `*ORDER SUMMARY*\n` +
      cart
        .map(
          (item: any) =>
            `• ${item.name} x ${item.qty} = ₹${item.price * item.qty}`
        )
        .join("\n") +
      `\n\nSubtotal: ₹${total}` +
      `\nShipping: ₹${shipping}` +
      `\n*GRAND TOTAL: ₹${grandTotal}*` +
      `\n\nPayment Method: ${payment}` +
      `\n\n*CUSTOMER DETAILS*` +
      `\nName: ${name}` +
      `\nPhone: ${phone}` +
      `\nAddress: ${address}` +
      `\n\nThank you for ordering from KJ Foods! ❤️`
  )

  )

  const upiLink = `upi://pay?pa=anue007-6@oksbi&pn=KJ Foods&am=${grandTotal}&cu=INR`

  const isMobile =
    typeof window !== "undefined" &&
    /Android|iPhone/i.test(navigator.userAgent)

  return (
    <div className="p-6 md:p-10 bg-black text-white min-h-screen">

      {/* HOME BUTTON */}
      <div className="mb-6">
        <Link href="/" className="bg-gray-800 px-4 py-2 rounded hover:bg-gray-700 transition">
          ← Back to Home
        </Link>
      </div>

      <h1 className="text-3xl mb-6 font-bold">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-400">No items in cart</p>
      ) : (
        <>
          {/* ITEMS */}
          {cart.map((item: any, i: number) => (
            <div key={i} className="bg-gray-900 p-4 mb-4 rounded-lg flex justify-between items-center shadow">
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-400">₹{item.price} x {item.qty}</p>
                <p className="text-yellow-400 font-bold">₹{item.price * item.qty}</p>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => decreaseQty(item.name)} className="bg-red-500 px-3 py-1 rounded">-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.name)} className="bg-green-500 px-3 py-1 rounded">+</button>
                <button onClick={() => removeItem(item.name)} className="bg-gray-700 px-3 py-1 rounded">❌</button>
              </div>
            </div>
          ))}

          {/* TOTAL */}
          <div className="mt-6 text-lg">
            <p>Total: ₹{total}</p>
            <p>Shipping: ₹{shipping}</p>
            <h2 className="text-xl mt-2 font-bold text-green-400">
              Grand Total: ₹{grandTotal}
            </h2>
          </div>

          {/* CUSTOMER DETAILS */}
          <div className="mt-6 bg-gray-900 p-5 rounded-lg shadow-lg">
            <h2 className="text-xl mb-3 text-yellow-400">Customer Details</h2>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-3 p-3 rounded bg-black border border-gray-700"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mb-3 p-3 rounded bg-black border border-gray-700"
            />

            <textarea
              placeholder="Full Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-3 rounded bg-black border border-gray-700"
            />
          </div>

          {/* PAYMENT */}
          <div className="mt-6 bg-gray-900 p-5 rounded-lg shadow-lg">
            <h2 className="text-xl mb-3 text-yellow-400">Payment Method</h2>

            <select
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              className="w-full p-3 rounded bg-black border border-gray-700"
            >
              <option>Cash on Delivery</option>
              <option>UPI / Online Payment</option>
              <option>Bank Transfer</option>
            </select>

            {/* UPI */}
            {payment === "UPI / Online Payment" && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => {
                    if (isMobile) {
                      window.location.href = upiLink
                    } else {
                      alert("Open this on mobile for UPI payment")
                    }
                  }}
                  className="bg-blue-500 px-6 py-3 rounded-lg mt-3"
                >
                  Pay Now 💳
                </button>
              </div>
            )}

            {/* BANK */}
            {payment === "Bank Transfer" && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => {
                    const bankMsg = encodeURIComponent(
                      "Hi, please share bank details for payment"
                    )
                    window.open(`https://wa.me/${whatsappNumber}?text=${bankMsg}`, "_blank")
                  }}
                  className="bg-yellow-500 px-6 py-2 rounded mt-3"
                >
                  Get Bank Details 📩
                </button>
              </div>
            )}
          </div>

          {/* ORDER BUTTON */}
          <button
            onClick={() => {
              if (!isFormValid) {
                alert("⚠️ Fill all details before placing order")
                return
              }

              window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
            }}
            className="mt-6 px-6 py-3 rounded-lg text-lg bg-green-500 hover:bg-green-600 transition"
          >
            Place Order on WhatsApp 📲
          </button>

        </>
      )}
    </div>
  )
}
