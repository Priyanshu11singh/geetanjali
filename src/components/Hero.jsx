import heroImg from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-radial-gradient(circle_at_top,_#fff7d6,_#ffffff_60%) px-6">
      
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/40 via-transparent to-yellow-200/30 pointer-events-none"></div>

      {/* Main Glass Card */}
      <div className="relative max-w-7xl w-full grid md:grid-cols-2 overflow-hidden rounded-[3rem] bg-white/70 backdrop-blur-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] border border-white/60">

        {/* LEFT CONTENT */}
        <div className="p-10 md:p-20">
          <span className="inline-flex items-center gap-2 bg-yellow-100/70 text-yellow-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-8">
            ★ Budget Luxury Stay
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-[1.1]">
            Experience Comfort at <br />
            <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              Hotel Geetanjali
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg max-w-md">
            Clean, affordable rooms with modern amenities — perfect for families,
            business travelers & tourists.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap gap-5">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="group relative bg-yellow-500 text-white px-9 py-4 rounded-2xl font-bold shadow-xl hover:shadow-yellow-300/50 transition-all hover:-translate-y-1"
            >
              Book on WhatsApp
              <span className="absolute inset-0 rounded-2xl ring-2 ring-yellow-400/30 group-hover:ring-yellow-300/60 transition"></span>
            </a>

            <a
              href="tel:+91XXXXXXXXXX"
              className="px-9 py-4 rounded-2xl font-bold border-2 border-yellow-500 text-yellow-700 hover:bg-yellow-50 transition"
            >
              Call Now
            </a>
          </div>

          {/* TRUST GRID */}
          <div className="mt-14 grid grid-cols-2 gap-4">
            {[
              "Near Station",
              "Hygienic Rooms",
              "24×7 Support",
              "Best Price Guarantee",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm font-medium text-gray-700"
              >
                <span className="w-7 h-7 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold shadow-sm">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex items-center justify-center p-10 md:p-14 bg-gradient-to-br from-yellow-50 to-white">
          
          {/* Glow */}
          <div className="absolute -inset-10 bg-yellow-300/30 blur-[120px]"></div>

          <div className="relative">
            <img
              src={heroImg}
              alt="Hotel Geetanjali Room"
              className="relative w-full h-480px rounded-[2.5rem] object-cover shadow-2xl transition-transform duration-700 hover:scale-[1.03]"
            />

            {/* PRICE BADGE */}
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-lg px-6 py-4 rounded-2xl shadow-xl border border-white/40">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                Starting from
              </p>
              <div className="flex items-end gap-1">
                <span className="text-3xl font-black text-yellow-600">₹999</span>
                <span className="text-gray-500 text-sm mb-1">/ night</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
