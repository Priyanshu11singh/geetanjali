export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">

        {/* Hotel Info */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Hotel <span className="text-yellow-600">Geetanjali</span>
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
            A comfortable and budget-friendly hotel offering clean rooms,
            quality service, and warm hospitality for families and travelers.
          </p>
        </div>

        {/* Address */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-900 mb-4">
            Location
          </h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            Mandafiya Sanwaliya Ji <br />
            Chittorgarh, Rajasthan <br />
            India
          </p>

          <a
            href="https://www.google.com/maps?q=Hotel+Geetanjali+Mandafiya+Sanwaliya+Ji+Chittorgarh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-sm font-medium text-yellow-600 hover:underline"
          >
            View on Google Maps →
          </a>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-900 mb-4">
            Contact
          </h4>

          <a
            href="tel:+917073735257"
            className="block text-sm text-gray-600 hover:text-yellow-600 transition"
          >
            +91 70737 35257
          </a>
          <a
            href="tel:+919636838042"
            className="block mt-2 text-sm text-gray-600 hover:text-yellow-600 transition"
          >
            +919636838042
          </a>

          <a
            href="tel:+919602406072"
            className="block mt-2 text-sm text-gray-600 hover:text-yellow-600 transition"
          >
            +91 96024 06072
          </a>

          <a
            href="https://wa.me/917073735257"
            className="inline-flex items-center justify-center mt-6 px-5 py-2.5 text-sm font-medium text-white bg-yellow-600 rounded-md hover:bg-yellow-700 transition shadow-sm"
          >
            Book via WhatsApp
          </a>
        </div>

        {/* Map */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-900 mb-4">
            Find Us
          </h4>

          <div className="w-full h-52 rounded-lg overflow-hidden border border-gray-200 shadow-sm">
            <iframe
              title="Hotel Geetanjali Location"
              src="https://www.google.com/maps?q=Hotel+Geetanjali+Mandafiya+Sanwaliya+Ji+Chittorgarh&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Hotel Geetanjali. All rights reserved.
      </div>
    </footer>
  );
}
