import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products from '../../data/products'
import { WhatsAppOrderButton } from '@/components/WhatsAppOrderButton'
import StarRating from '@/components/StarRating'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0])
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product.colors?.[0])

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  return (
    <main className="max-w-6xl mx-auto px-5 py-10">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-[#9b7b63] hover:text-[#c9714e] transition-colors mb-8">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
        Back to shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#f5ede4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#c9714e]/10 text-[#c9714e]">
              {product.category}
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold text-[#2c1a0e] mt-2 mb-3 leading-tight">
            {product.name}
          </h1>

          <div className="font-display text-2xl font-bold text-[#c9714e] mb-6">
            KES {product.price.toLocaleString()}
          </div>

          <p className="text-[#5c3d2a] leading-relaxed mb-8 text-sm">{product.description}</p>

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-5">
              <label className="block text-xs font-semibold uppercase tracking-widest text-[#9b7b63] mb-2">
                Size
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-150 ${
                      selectedSize === size
                        ? 'bg-[#2c1a0e] text-white border-[#2c1a0e]'
                        : 'bg-white text-[#5c3d2a] border-[#e8d5c4] hover:border-[#c9714e]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-8">
              <label className="block text-xs font-semibold uppercase tracking-widest text-[#9b7b63] mb-2">
                Colour
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-150 ${
                      selectedColor === color
                        ? 'bg-[#2c1a0e] text-white border-[#2c1a0e]'
                        : 'bg-white text-[#5c3d2a] border-[#e8d5c4] hover:border-[#c9714e]'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.inStock ? (
            <div className="flex flex-col sm:flex-row gap-3">
              <WhatsAppOrderButton
                product={product}
                size={selectedSize}
                color={selectedColor}
                className="flex-1 justify-center"
                label="Order via WhatsApp"
              />
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-sm text-gray-500">
              This item is currently out of stock. Chat with us on WhatsApp to be notified when it's back.
            </div>
          )}

          {/* Delivery note */}
          <div className="mt-6 flex items-start gap-3 bg-[#fdf0e8] border border-[#e8d5c4] rounded-xl px-4 py-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9714e" strokeWidth="1.8" className="mt-0.5 shrink-0">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            <p className="text-xs text-[#5c3d2a] leading-relaxed">
              Same-day delivery across Nairobi. <Link to="/delivery" className="text-[#c9714e] underline underline-offset-2">Check delivery fees</Link> for your area.
            </p>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold text-[#2c1a0e] mb-6">More in {product.category}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((p) => (
              <Link
                key={p.id}
                to="/products/$productId"
                params={{ productId: p.id.toString() }}
                className="group block bg-white border border-[#e8d5c4] rounded-2xl overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#2c1a0e] text-sm mb-1">{p.name}</h3>
                  <div className="font-display font-bold text-[#c9714e]">KES {p.price.toLocaleString()}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
