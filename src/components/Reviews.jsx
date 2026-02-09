const reviews = [
  {
    name: "Rakesh Meena",
    place: "Jaipur",
    rating: 5,
    text: "Clean rooms, polite staff and very tasty food. Best hotel near Sanwariyaji.",
  },
  {
    name: "Suman Devi",
    place: "Bhilwara",
    rating: 5,
    text: "Perfect place for family stay. Rooms were neat and food felt homely.",
  },
  {
    name: "Amit Jain",
    place: "Indore",
    rating: 4,
    text: "Good budget hotel with AC rooms. Restaurant food quality is excellent.",
  },
  {
    name: "Neha Sharma",
    place: "Udaipur",
    rating: 5,
    text: "Very hygienic restaurant and peaceful stay. Staff was very cooperative.",
  },
  {
    name: "Vijay Patel",
    place: "Ahmedabad",
    rating: 4,
    text: "Stayed during pilgrimage. Location is convenient and service is fast.",
  },
];

export default function Reviews() {
  return (
    <section className="py-24 px-4 bg-[#f8f9fa]">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full text-xs font-semibold text-gray-600 shadow">
            <span className="text-blue-500 font-bold">G</span> Google Reviews
          </span>

          <h2 className="text-4xl font-extrabold text-gray-900 mt-4">
            What Guests <span className="text-yellow-500">Say</span> About{" "}
            <span className="text-yellow-500">Us</span>
          </h2>

          <p className="mt-3 text-gray-600 max-w-xl mx-auto">
            Real feedback from guests who stayed and dined with us.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-3">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-lg">
                  {r.name.charAt(0)}
                </div>

                {/* Name */}
                <div>
                  <div className="font-semibold text-gray-900">{r.name}</div>
                  <div className="text-xs text-gray-500">{r.place}</div>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span
                    key={index}
                    className={`text-lg ${
                      index < r.rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Review text */}
              <p className="text-gray-700 text-sm leading-relaxed">{r.text}</p>

              {/* Google label */}
              <div className="mt-4 text-xs text-gray-400 flex items-center gap-1">
                <span className="font-semibold text-blue-500">Google</span>{" "}
                review
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
