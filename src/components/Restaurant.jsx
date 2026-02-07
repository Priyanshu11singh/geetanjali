import restaurant from "../assets/restaurant.png";
import { Link } from "react-router-dom";


export default function Restaurant() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-white to-yellow-50">
      
      {/* Decorative background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-100/40 via-transparent to-yellow-200/30 pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* Image */}
        <div className="relative group">
          {/* Glow */}
          <div className="absolute -inset-6 bg-yellow-300/30 blur-3xl rounded-full group-hover:bg-yellow-400/40 transition duration-500"></div>

          <img
            src={restaurant}
            alt="Hotel Geetanjali Family Restaurant"
            className="relative rounded-[2.5rem] shadow-2xl w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* Hygiene Badge */}
          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-lg border border-white/40">
            <span className="text-xs font-bold text-green-600">
              ✓ Hygienic & Fresh Food
            </span>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
            Pure Veg • Family Friendly
          </span>

          <h2 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
            Family <span className="text-yellow-500">Restaurant</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-md mb-8">
            Relish delicious, freshly prepared meals in a clean and calm
            environment. Ideal for families, pilgrims, and travelers seeking
            homely food.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4 mb-10 text-sm text-gray-700">
            {[
              "Pure Veg Cuisine",
              "Clean Dining Area",
              "Family Seating",
              "Quick Service",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>

          {/* CTA */}
          <Link
            to="/menu"
            className="inline-block bg-yellow-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-yellow-600 hover:shadow-yellow-300/50 transition"
          >
            View Menu / Dine With Us
          </Link>
        </div>

      </div>
    </section>
  );
}
