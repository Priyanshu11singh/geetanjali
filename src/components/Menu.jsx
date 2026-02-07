export default function Menu() {
  return (
    <section id="menu" className="py-24 px-4 bg-[#fff9ec]">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
            Family Restaurant
          </span>
          <h2 className="text-4xl font-extrabold text-gray-900">
            Our <span className="text-yellow-500">Menu</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Fresh, hygienic and delicious food prepared with love.
          </p>
        </div>

        {/* MENU GRID */}
        <div className="grid md:grid-cols-2 gap-10">

          <MenuCard title="Green Vegetable">
            <MenuItem h="आलू मटर" e="Aloo Mutter" price="90" />
            <MenuItem h="आलू पालक" e="Aloo Palak" price="90" />
            <MenuItem h="आलू टमाटर" e="Aloo Tomato" price="90" />
            <MenuItem h="सेव टमाटर" e="Sev Tomato" price="90" />
            <MenuItem h="आलू जीरा" e="Aloo Jeera" price="80" />
            <MenuItem h="चना मसाला" e="Chana Masala" price="110" />
            <MenuItem h="मिक्स वेज" e="Mix Veg" price="140" />
          </MenuCard>

          <MenuCard title="Paneer Special">
            <MenuItem h="पनीर मसाला" e="Paneer Masala" price="130" />
            <MenuItem h="शाही पनीर" e="Shahi Paneer" price="140" />
            <MenuItem h="हांडी पनीर" e="Handi Paneer" price="150" />
            <MenuItem h="पनीर भुर्जी" e="Paneer Bhurji" price="170" />
            <MenuItem h="कढ़ाई पनीर" e="Kadhai Paneer" price="170" />
          </MenuCard>

          <MenuCard title="Dal">
            <MenuItem h="दाल फ्राई" e="Dal Fry" price="100" />
            <MenuItem h="दाल तड़का" e="Dal Tadka" price="120" />
            <MenuItem h="दाल फ्राई बटर" e="Dal Fry Butter" price="120" />
          </MenuCard>

          <MenuCard title="Roti & Paratha">
            <MenuItem h="साधारण रोटी" e="Plain Chapati" price="10" />
            <MenuItem h="बटर रोटी" e="Butter Chapati" price="12" />
            <MenuItem h="बटर पराठा" e="Butter Paratha" price="50" />
            <MenuItem h="आलू पराठा" e="Aloo Paratha" price="50" />
            <MenuItem h="पनीर पराठा" e="Paneer Paratha" price="90" />
          </MenuCard>

          <MenuCard title="Rice">
            <MenuItem h="सादा चावल" e="Plain Rice" price="60" />
            <MenuItem h="जीरा राइस" e="Jeera Rice" price="90" />
            <MenuItem h="वेज पुलाव" e="Veg Pulav" price="100" />
            <MenuItem h="वेज बिरयानी" e="Veg Biryani" price="130" />
          </MenuCard>

          <MenuCard title="Hot & Cold">
            <MenuItem h="चाय" e="Tea" price="20" />
            <MenuItem h="कॉफी" e="Coffee" price="30" />
            <MenuItem h="दूध" e="Milk" price="40" />
            <MenuItem h="मिनरल वाटर" e="Mineral Water" price="20" />
          </MenuCard>

        </div>

        {/* ROOM ORDER CTA */}
        <div className="mt-24 bg-gradient-to-r from-yellow-400 to-yellow-200 rounded-3xl p-10 md:p-14 shadow-2xl text-white">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block bg-white/20 text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
              Room Service Available
            </span>

            <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
              Book Your Order From Your Room 🛎️
            </h3>

            <p className="text-white/90 max-w-2xl mx-auto mb-8 text-lg">
              Enjoy freshly prepared, hygienic food delivered straight to your room.
              Perfect for families, pilgrims, and tired travelers.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7073735257"
                className="bg-white text-yellow-600 px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-yellow-100 transition"
              >
                📞 Call to Order
              </a>

              <a
                href="https://wa.me/917073735257"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-green-700 transition"
              >
                💬 WhatsApp Order
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ---------- Reusable Components ---------- */

function MenuCard({ title, children }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border border-yellow-200">
      <h3 className="text-2xl font-bold text-yellow-600 mb-6 border-b pb-2">
        {title}
      </h3>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function MenuItem({ h, e, price }) {
  return (
    <div className="flex justify-between items-start">
      <div>
        <p className="font-medium text-gray-800">{h}</p>
        <p className="text-sm text-gray-500">{e}</p>
      </div>
      <span className="font-bold text-yellow-600">₹{price}</span>
    </div>
  );
}
