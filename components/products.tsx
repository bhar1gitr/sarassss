"use client"

import { useCart } from "@/context/cart-context"

export default function Products() {
  const { addToCart } = useCart()

  const products = [
    {
      id: 1,
      name: "Classic White Tee",
      price: "$29",
      image: "/white-t-shirt-minimalist.jpg",
    },
    {
      id: 2,
      name: "Black Oversized Shirt",
      price: "$49",
      image: "/black-oversized-shirt.jpg",
    },
    {
      id: 3,
      name: "Monochrome Hoodie",
      price: "$59",
      image: "/black-hoodie-minimalist.jpg",
    },
    {
      id: 4,
      name: "Premium Denim",
      price: "$79",
      image: "/black-denim-jeans.png",
    },
  ]

  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Collections</h2>
          <p className="text-gray-600 text-lg">Handpicked pieces for the modern minimalist</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="bg-gray-100 aspect-square mb-4 overflow-hidden rounded-lg">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 font-medium mb-4">{product.price}</p>
              <button
                onClick={() =>
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                  })
                }
                className="w-full bg-black text-white py-2 font-semibold hover:opacity-80 transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
