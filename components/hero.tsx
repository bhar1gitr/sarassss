export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">Timeless Style, Modern Edge</h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Discover our curated collection of premium clothing designed for those who appreciate quality and
              simplicity. Every piece tells a story.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#products" className="px-8 py-3 bg-black text-white font-semibold hover:bg-gray-800 transition">
                Shop Now
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="bg-gray-100 aspect-square flex items-center justify-center rounded-lg">
            <img
              src="/minimalist-fashion-clothing-display.jpg"
              alt="Sarasss Collection"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
