import room1 from "../assets/ac.png";
import room2 from "../assets/nonac.png";

export default function Rooms() {
  const rooms = [
    {
      img: room1,
      title: "AC Room",
      desc: "Premium comfort with air conditioning, cozy beds and a peaceful ambiance.",
      features: ["Air Conditioning", "Free Wi-Fi", "Attached Bathroom"]
    },
    {
      img: room2,
      title: "Non-AC Room",
      desc: "Budget-friendly, spacious and well-ventilated rooms for a comfortable stay.",
      features: ["Ceiling Fan", "Free Wi-Fi", "Clean Bedding"]
    }
  ];

  return (
    <section
      id="rooms"
      className="relative py-24 px-4 bg-gradient-to-b from-[#fff7d1] via-white to-white"
    >
      {/* Section Heading */}
      <div className="text-center mb-16">
        <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
          Comfortable & Affordable
        </span>
        <h2 className="text-4xl font-extrabold text-gray-900">
          Our <span className="text-yellow-500">Rooms</span>
        </h2>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Choose from our well-maintained rooms designed for comfort, hygiene and value.
        </p>
      </div>

      {/* Room Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {rooms.map((room, i) => (
          <div
            key={i}
            className="group bg-white/80 backdrop-blur rounded-3xl shadow-xl overflow-hidden border border-yellow-200 hover:-translate-y-2 transition-all duration-500"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={room.img}
                alt={room.title}
                className="h-72 w-full object-cover group-hover:scale-105 transition duration-700"
              />
            </div>

            {/* Content */}
            <div className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {room.title}
              </h3>

              <p className="text-gray-600 mb-6">
                {room.desc}
              </p>

              {/* Features */}
              <div className="flex flex-wrap justify-center gap-3 mb-8 text-sm text-gray-700">
                {room.features.map((f, idx) => (
                  <span
                    key={idx}
                    className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full border border-yellow-200"
                  >
                    {f}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <a
                href="https://wa.me/917073735257"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-yellow-500 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-yellow-600 transition"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
