
"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react"

import type { ReactNode } from "react"

type CartItem = {
  name: string
  price: number
  image: string
  qty: number
}

type CartContextType = {
  cart: CartItem[]
  isCartOpen: boolean
  addToCart: (item: CartItem) => void
  removeItem: (name: string) => void
  increaseQty: (name: string) => void
  decreaseQty: (name: string) => void
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({
  children
}: {
  children: ReactNode
}) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // LOAD SAVED CART
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("kj-foods-cart")

      if (savedCart) {
        setCart(JSON.parse(savedCart))
      }
    } catch {
      localStorage.removeItem("kj-foods-cart")
    }

    setLoaded(true)
  }, [])

  // SAVE CART
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "kj-foods-cart",
        JSON.stringify(cart)
      )
    }
  }, [cart, loaded])

  // ADD PRODUCT
  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(
        i => i.name === item.name
      )

      if (existing) {
        return prev.map(i =>
          i.name === item.name
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      }

      return [...prev, { ...item, qty: 1 }]
    })
  }

  // REMOVE PRODUCT
  const removeItem = (name: string) => {
    setCart(prev =>
      prev.filter(item => item.name !== name)
    )
  }

  // INCREASE QUANTITY
  const increaseQty = (name: string) => {
    setCart(prev =>
      prev.map(item =>
        item.name === name
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    )
  }

  // DECREASE QUANTITY
  const decreaseQty = (name: string) => {
    setCart(prev =>
      prev.map(item =>
        item.name === name
          ? { ...item, qty: Math.max(1, item.qty - 1) }
          : item
      )
    )
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        addToCart,
        removeItem,
        increaseQty,
        decreaseQty,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false)
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    )
  }

  return context
}
