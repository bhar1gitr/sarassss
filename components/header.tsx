"use client"

import { useState } from "react"
import Link from "next/link"
import { useCart } from "@/context/cart-context"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { items } = useCart()

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="fixed top-0 w-full bg-white border-b border-black z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-wider">
          SARASSS
        </Link>

        <div className="hidden md:flex gap-8">
          <Link href="#products" className="hover:opacity-60 transition">
            Collections
          </Link>
          <Link href="#about" className="hover:opacity-60 transition">
            About
          </Link>
          <Link href="#contact" className="hover:opacity-60 transition">
            Contact
          </Link>
        </div>

        <button onClick={() => setIsCartOpen(!isCartOpen)} className="relative hover:opacity-60 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex flex-col gap-1.5">
          <div className="w-6 h-0.5 bg-black"></div>
          <div className="w-6 h-0.5 bg-black"></div>
          <div className="w-6 h-0.5 bg-black"></div>
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-black md:hidden">
            <div className="flex flex-col gap-4 p-4">
              <Link href="#products" className="hover:opacity-60 transition">
                Collections
              </Link>
              <Link href="#about" className="hover:opacity-60 transition">
                About
              </Link>
              <Link href="#contact" className="hover:opacity-60 transition">
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>

      {isCartOpen && <CartSidebar onClose={() => setIsCartOpen(false)} />}
    </header>
  )
}

function CartSidebar({ onClose }: { onClose: () => void }) {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart()

  const handleCheckout = () => {
    if (items.length === 0) return

    const cartSummary = items
      .map(
        (item) =>
          `${item.name} x${item.quantity} - $${(Number.parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}`,
      )
      .join("\n")

    const message = `Hi! I'd like to order:\n\n${cartSummary}\n\nTotal: $${total}`
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
    clearCart()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-16 w-full sm:w-96 bg-white border-l border-black h-[calc(100vh-64px)] flex flex-col">
        <div className="p-6 border-b border-black">
          <h2 className="text-2xl font-bold">Your Cart</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <p className="text-gray-600">Your cart is empty</p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="border-b border-gray-200 pb-4">
                  <div className="flex gap-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-gray-600">{item.price}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 border border-black hover:bg-black hover:text-white transition"
                        >
                          -
                        </button>
                        <span className="px-3">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 border border-black hover:bg-black hover:text-white transition"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-auto text-red-600 hover:text-red-800 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black p-6 space-y-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span>${total}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-3 font-semibold hover:opacity-80 transition"
            >
              Checkout via WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
