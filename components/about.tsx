export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-gray-200 aspect-square rounded-lg">
            <img
              src="/fashion-brand-lifestyle.jpg"
              alt="About Sarasss"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">About Sarasss</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Founded with a vision to create timeless clothing that transcends trends, Sarasss is dedicated to quality,
              sustainability, and minimalist design. We believe in the power of simplicity and the beauty of
              well-crafted pieces.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Each item in our collection is carefully selected to ensure it meets our standards for comfort,
              durability, and style. We're committed to providing our customers with clothing that lasts.
            </p>
            <div className="flex gap-4 pt-4">
              <div>
                <p className="text-3xl font-bold">100%</p>
                <p className="text-gray-600">Quality Assured</p>
              </div>
              <div>
                <p className="text-3xl font-bold">500+</p>
                <p className="text-gray-600">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
