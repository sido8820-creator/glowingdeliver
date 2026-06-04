import { createFileRoute, Link } from '@tanstack/react-router'
import deliveryAreas from '@/data/delivery'
import settings from '@/data/settings'

export const Route = createFileRoute('/delivery')({
  component: DeliveryPage,
})

function DeliveryPage() {
  return (
    <main className="max-w-4xl mx-auto px-5 py-12">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-[#9b7b63] hover:text-[#c9714e] transition-colors mb-8">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
        Back to shop
      </Link>

      <div className="mb-10">
        <h1 className="font-display text-4xl font-bold text-[#2c1a0e] mb-3">Delivery Areas &amp; Fees</h1>
        <p className="text-[#9b7b63] leading-relaxed">
          We deliver same-day across Nairobi. Orders placed before 2 pm are guaranteed same-day.
          Delivery fees are collected from the rider at your door.
        </p>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#e8d5c4] rounded-2xl overflow-hidden shadow-sm mb-10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#2c1a0e] text-white">
              <th className="text-left px-6 py-4 font-semibold text-xs uppercase tracking-widest">Area</th>
              <th className="text-right px-6 py-4 font-semibold text-xs uppercase tracking-widest">Fee (KES)</th>
              <th className="text-right px-6 py-4 font-semibold text-xs uppercase tracking-widest hidden sm:table-cell">Timeline</th>
            </tr>
          </thead>
          <tbody>
            {deliveryAreas.map((area, i) => (
              <tr
                key={area.area}
                className={`border-t border-[#e8d5c4] ${i % 2 === 0 ? 'bg-white' : 'bg-[#fdf6f0]'}`}
              >
                <td className="px-6 py-4 font-medium text-[#2c1a0e]">{area.area}</td>
                <td className="px-6 py-4 text-right font-display font-bold text-[#c9714e]">
                  {area.fee === 0 ? 'Quoted on request' : `${area.fee.toLocaleString()}`}
                </td>
                <td className="px-6 py-4 text-right text-[#9b7b63] hidden sm:table-cell">{area.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FAQ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {[
          {
            q: 'How do I pay for delivery?',
            a: 'Delivery fees are collected by the rider in cash or M-Pesa when they arrive at your door. You pay the product cost upfront via M-Pesa when you place your order.',
          },
          {
            q: 'What if I\'m not in Nairobi?',
            a: 'We ship outside Nairobi via courier (G4S, Posta). Delivery takes 1–3 business days. WhatsApp us for a quote.',
          },
          {
            q: 'Can I track my delivery?',
            a: "We'll send you rider contact details and a delivery update on WhatsApp once your order is dispatched.",
          },
          {
            q: 'What\'s the order deadline for same-day delivery?',
            a: "Orders placed by 2:00 pm Monday–Saturday are guaranteed same-day delivery. After that, we'll confirm with you on WhatsApp.",
          },
        ].map(({ q, a }) => (
          <div key={q} className="bg-white border border-[#e8d5c4] rounded-2xl p-6">
            <h3 className="font-semibold text-[#2c1a0e] mb-2 text-sm">{q}</h3>
            <p className="text-[#9b7b63] text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center bg-[#2c1a0e] text-white rounded-2xl p-10">
        <h2 className="font-display text-2xl font-bold mb-2">Ready to order?</h2>
        <p className="text-[#9b7b63] text-sm mb-6">Chat with us on WhatsApp — we'll confirm delivery to your area and have it to you today.</p>
        <a
          href={`https://wa.me/${settings.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#c9714e] text-white font-semibold hover:bg-[#b5613f] transition-colors text-sm"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Chat on WhatsApp
        </a>
      </div>
    </main>
  )
}
