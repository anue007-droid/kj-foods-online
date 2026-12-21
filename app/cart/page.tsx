
"use client"

import { useCart } from "../context/CartContext"
import { useState } from "react"
import Link from "next/link"

type CartItem = {
  name: string
  price: number
  qty: number
  image: string
}

export default function CartPage() {
  const { cart, increaseQty, decreaseQty, removeItem } = useCart()

  const [payment, setPayment] = useState("Cash on Delivery")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")

  // CALCULATE TOTAL
  const total = cart.reduce(
    (sum: number, item: CartItem) =>
      sum + item.price * item.qty,
    0
  )

  const shipping = 50
  const grandTotal = total + shipping

  // WHATSAPP NUMBER
  const whatsappNumber = "919500636955"

  // PHONE VALIDATION
  const cleanPhone = phone.replace(/\D/g, "")

  const isFormValid =
    name.trim() !== "" &&
    cleanPhone.length >= 10 &&
    address.trim() !== "" &&
    cart.length > 0

  // WHATSAPP ORDER MESSAGE
  const message = encodeURIComponent(
    `🛒 *NEW ORDER - KJ FOODS*\n\n` +
      `*ORDER SUMMARY*\n` +
      cart
        .map(
          (item: CartItem) =>
            `• ${item.name} x ${item.qty} = ₹${item.price * item.qty}`
        )
        .join("\n") +
      `\n\nSubtotal: ₹${total}` +
      `\nShipping: ₹${shipping}` +
      `\n*GRAND TOTAL: ₹${grandTotal}*` +
      `\n\nPayment Method: ${payment}` +
      `\n\n*CUSTOMER DETAILS*` +
      `\nName: ${name.trim()}` +
      `\nPhone: ${phone}` +
      `\nAddress: ${address.trim()}` +
      `\n\nThank you for ordering from KJ Foods! ❤️`
  )

  // UPI PAYMENT LINK
  const upiLink = `upi://pay?pa=anue007-6@oksbi&pn=KJ%20Foods&am=${grandTotal}&cu=INR`

  // MOBILE DETECTION
  const isMobile =
    typeof navigator !== "undefined" &&
    /Android|iPhone/i.test(navigator.userAgent)

  return (
    <div className="p-6 md:p-10 bg-black text-white min-h-screen">

      {/* HOME BUTTON */}
      <div className="mb-6">
        <Link
          href="/"
          className="bg-gray-800 px-4 py-2 rounded hover:bg-gray-700 transition"
        >
          ← Back to Home
        </Link>
      </div>

      <h1 className="text-3xl mb-6 font-bold">
        🛒 Your Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg mb-5">
            Your cart is empty 🛒
          </p>

          <Link
            href="/"
            className="inline-block bg-yellow-500 text-black px-6 py-3 rounded-lg"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>

          {/* CART ITEMS */}
          {cart.map((item: CartItem) => (
            <div
              key={item.name}
              className="bg-gray-900 p-4 mb-4 rounded-lg flex flex-wrap justify-between items-center shadow gap-4"
            >

              <div>
                <h2 className="text-lg font-semibold">
                  {item.name}
                </h2>

                <p className="text-gray-400">
                  ₹{item.price} x {item.qty}
                </p>

                <p className="text-yellow-400 font-bold">
                  ₹{item.price * item.qty}
                </p>
              </div>

              {/* QUANTITY CONTROLS */}
              <div className="flex items-center gap-2">

                <button
                  onClick={() => decreaseQty(item.name)}
                  className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                  onClick={() => increaseQty(item.name)}
                  className="bg-green-500 px-3 py-1 rounded hover:bg-green-600"
                >
                  +
                </button>

                <button
                  onClick={() => removeItem(item.name)}
                  className="bg-gray-700 px-3 py-1 rounded hover:bg-red-600"
                >
                  ❌
                </button>

              </div>
            </div>
          ))}

          {/* PRICE SUMMARY */}
          <div className="mt-6 text-lg">

            <p>
              Subtotal: ₹{total}
            </p>

            <p>
              Shipping: ₹{shipping}
            </p>

            <h2 className="text-xl mt-2 font-bold text-green-400">
              Grand Total: ₹{grandTotal}
            </h2>

          </div>

          {/* CUSTOMER DETAILS */}
          <div className="mt-6 bg-gray-900 p-5 rounded-lg shadow-lg">

            <h2 className="text-xl mb-4 text-yellow-400">
              Customer Details
            </h2>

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
              placeholder="Full Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={4}
              className="w-full p-3 rounded bg-black border border-gray-700"
            />

          </div>

          {/* PAYMENT METHOD */}
          <div className="mt-6 bg-gray-900 p-5 rounded-lg shadow-lg">

            <h2 className="text-xl mb-3 text-yellow-400">
              Payment Method
            </h2>

            <select
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              className="w-full p-3 rounded bg-black border border-gray-700"
            >
              <option>Cash on Delivery</option>
              <option>UPI / Online Payment</option>
              <option>Bank Transfer</option>
            </select>

            {/* UPI PAYMENT */}
            {payment === "UPI / Online Payment" && (
              <div className="mt-4 text-center">

                <p className="text-gray-400 mb-2">
                  Amount to Pay: ₹{grandTotal}
                </p>

                <button
                  onClick={() => {
                    if (isMobile) {
                      window.location.href = upiLink
                    } else {
                      alert(
                        "Please open KJ Foods on your mobile phone to make UPI payment."
                      )
                    }
                  }}
                  className="bg-blue-500 px-6 py-3 rounded-lg mt-3 hover:bg-blue-600"
                >
                  Pay Now 💳
                </button>

              </div>
            )}

            {/* BANK TRANSFER */}
            {payment === "Bank Transfer" && (
              <div className="mt-4 text-center">

                <button
                  onClick={() => {
                    const bankMsg = encodeURIComponent(
                      "Hi KJ Foods, please share your bank details for payment."
                    )

                    window.open(
                      `https://wa.me/${whatsappNumber}?text=${bankMsg}`,
                      "_blank"
                    )
                  }}
                  className="bg-yellow-500 text-black px-6 py-3 rounded-lg mt-3 hover:bg-yellow-600"
                >
                  Get Bank Details 📩
                </button>

              </div>
            )}

          </div>

          {/* PLACE ORDER */}
          <button
            onClick={() => {

              if (!isFormValid) {
                alert(
                  "⚠️ Please enter your name, valid phone number and delivery address."
                )
                return
              }

              window.open(
                `https://wa.me/${whatsappNumber}?text=${message}`,
                "_blank"
              )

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
