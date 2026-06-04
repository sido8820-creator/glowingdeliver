import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products from '@/data/products'
import reviews from '@/data/reviews'
import settings from '@/data/settings'
import StarRating from '@/components/StarRating'
import { WhatsAppOrderButton } from '@/components/WhatsAppOrderButton'
import type { Product } from '@/data/products'

export const Route = createFileRoute('/')({
  component: ShopPage,
})

const CATEGORIES = ['All', 'Shoes', 'Clothes', 'Jewellery', 'Bags'] as const
type CategoryFilter = (typeof CATEGORIES)[number]

function CategoryBadge({ category }: { category: Product['category'] }) {
  const colours: Record<Product['category'], string> = {
    Shoes: 'bg-amber-100 text-amber-800',
    Clothes: 'bg-rose-100 text-rose-800',
    Jewellery: 'bg-yellow-100 text-yellow-800',
    Bags: 'bg-stone-100 text-stone-700',
  }
  return (
    <span className={`text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full ${colours[category]}`}>
      {category}
    </span>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card animate-fade-up group relative bg-white rounded-2xl overflow-hidden border border-[#e8d5c4] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <Link to="/products/$productId" params={{ productId: product.id.toString() }} className="block overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <CategoryBadge category={product.category} />
          {!product.inStock && (
            <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
              Out of stock
            </span>
          )}
        </div>

        <Link to="/products/$productId" params={{ productId: product.id.toString() }}>
          <h2 className="font-display text-lg font-semibold text-[#2c1a0e] mb-1 leading-snug hover:text-[#c9714e] transition-colors">
            {product.name}
          </h2>
        </Link>

        <p className="text-sm text-[#9b7b63] leading-relaxed mb-4 flex-1">
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-between gap-3 mt-auto">
          <div className="font-display text-xl font-bold text-[#2c1a0e]">
            KES {product.price.toLocaleString()}
          </div>
          {product.inStock ? (
            <WhatsAppOrderButton product={product} label="Order" className="text-xs px-4 py-2" />
          ) : (
            <span className="text-xs text-[#9b7b63] italic">Unavailable</span>
          )}
        </div>
      </div>
    </div>
  )
}

function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All')

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory)

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#2c1a0e] text-white">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-5 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <div className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#c9714e] font-semibold mb-4 border border-[#c9714e]/40 px-3 py-1 rounded-full">
              Nairobi Same-Day Delivery
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-5">
              Fashion that{' '}
              <span className="italic text-[#c9714e]">glows</span>,<br />
              delivered to you.
            </h1>
            <p className="text-[#d0b8a8] text-lg leading-relaxed mb-8 max-w-lg">
              Shoes, clothes, jewellery &amp; bags curated for the Kenyan woman. Order on WhatsApp, pay via M-Pesa — it's that simple.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c9714e] text-white font-semibold hover:bg-[#b5613f] transition-all duration-200 shadow-lg"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
              <a
                href="#shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white hover:bg-white/10 transition-all duration-200"
              >
                Browse Collection
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="flex md:flex-col gap-6 md:gap-8 shrink-0">
            {[
              { value: '500+', label: 'Happy customers' },
              { value: 'Same day', label: 'Nairobi delivery' },
              { value: 'M-Pesa', label: 'Easy payment' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl md:text-3xl font-bold text-[#c9714e]">{stat.value}</div>
                <div className="text-xs text-[#9b7b63] uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="max-w-7xl mx-auto px-5 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#2c1a0e]">Our Collection</h2>
            <p className="text-[#9b7b63] mt-1 text-sm">
              {filtered.length} item{filtered.length !== 1 ? 's' : ''}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </p>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-[#c9714e] text-white border-[#c9714e] shadow-sm'
                    : 'bg-white text-[#5c3d2a] border-[#e8d5c4] hover:border-[#c9714e] hover:text-[#c9714e]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-[#9b7b63]">
            <p className="font-display text-2xl mb-2">Nothing here yet</p>
            <p className="text-sm">Check back soon or browse another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* How to Order */}
      <section className="bg-[#2c1a0e] text-white py-16">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="font-display text-3xl font-bold mb-3">How to Order</h2>
          <p className="text-[#9b7b63] mb-12">Three easy steps — no account, no app, just WhatsApp.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Pick your item', desc: 'Browse the collection and click "Order via WhatsApp" on the product you love.' },
              { step: '02', title: 'Confirm &amp; pay', desc: 'Chat with us on WhatsApp, confirm your size/colour, then pay via M-Pesa.' },
              { step: '03', title: 'Receive delivery', desc: "We dispatch same-day within Nairobi. You'll get a delivery update on WhatsApp." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="font-display text-6xl font-bold text-[#3d2510] mb-3 leading-none">{step}</div>
                <h3 className="font-semibold text-white mb-2" dangerouslySetInnerHTML={{ __html: title }} />
                <p className="text-[#9b7b63] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <a
              href={`https://wa.me/${settings.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#c9714e] text-white font-semibold hover:bg-[#b5613f] transition-all duration-200 shadow-lg text-sm"
            >
              Start Your Order Now
            </a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-[#2c1a0e] mb-2">Customer Love</h2>
          <p className="text-[#9b7b63] text-sm">Real reviews from real Kenyan shoppers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-[#e8d5c4] rounded-2xl p-6 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <StarRating rating={review.rating} />
                <span className="text-xs text-[#9b7b63]">
                  {new Date(review.date).toLocaleDateString('en-KE', { month: 'short', year: 'numeric' })}
                </span>
              </div>
              <p className="text-sm text-[#5c3d2a] leading-relaxed flex-1">"{review.review}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-[#e8d5c4]">
                <div className="w-8 h-8 rounded-full bg-[#c9714e]/20 flex items-center justify-center text-[#c9714e] font-semibold text-xs">
                  {review.avatarInitials}
                </div>
                <div>
                  <div className="font-semibold text-sm text-[#2c1a0e]">{review.customerName}</div>
                  <div className="text-xs text-[#9b7b63]">Bought: {review.product}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* M-Pesa info banner */}
      <section className="max-w-4xl mx-auto px-5 pb-16">
        <div className="rounded-2xl bg-[#fdf0e8] border border-[#e8d5c4] p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#c9714e]/10 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9714e" strokeWidth="1.8">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-display font-bold text-xl text-[#2c1a0e] mb-1">Pay via M-Pesa</h3>
            <p className="text-sm text-[#9b7b63] leading-relaxed">
              Send payment to <strong className="text-[#2c1a0e]">{settings.mpesaNumber}</strong> ({settings.mpesaName}).
              We only accept M-Pesa — safe, instant, and hassle-free.
            </p>
          </div>
          <a
            href={`https://wa.me/${settings.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2.5 rounded-full bg-[#c9714e] text-white text-sm font-semibold hover:bg-[#b5613f] transition-colors"
          >
            Order Now
          </a>
        </div>
      </section>
    </main>
  )
}
