import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import settings from '@/data/settings'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: `${settings.storeName} — Kenyan Fashion Delivered` },
      { name: 'description', content: 'Shoes, clothes, jewellery and bags delivered same-day across Nairobi. Order via WhatsApp, pay via M-Pesa.' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-[#fdf6f0]">
        <Header />
        {children}
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}

function Footer() {
  return (
    <footer className="border-t border-[#e8d5c4] bg-[#2c1a0e] text-[#d0b8a8] mt-24">
      <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-white text-lg mb-3">Glowing Delivered</h3>
          <p className="text-sm leading-relaxed text-[#9b7b63]">
            Kenyan fashion, delivered to your door. Shoes, clothes, jewellery &amp; bags — all ordered via WhatsApp and paid via M-Pesa.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-3">Order &amp; Pay</h4>
          <ul className="space-y-2 text-sm">
            <li>WhatsApp: <a href={`https://wa.me/${settings.whatsapp}`} className="text-[#c9714e] hover:text-[#e08a67]" target="_blank" rel="noopener noreferrer">{settings.whatsapp}</a></li>
            <li>M-Pesa Paybill / Till: {settings.mpesaNumber}</li>
            <li>Payment: {settings.paymentMethod}</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-[#c9714e] transition-colors">Shop All</a></li>
            <li><a href="/delivery" className="hover:text-[#c9714e] transition-colors">Delivery Areas &amp; Fees</a></li>
            <li><a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#c9714e] transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#3d2510] px-5 py-4 text-center text-[#5c3d2a] text-xs">
        © {new Date().getFullYear()} Glowing Delivered. All rights reserved.
      </div>
    </footer>
  )
}
