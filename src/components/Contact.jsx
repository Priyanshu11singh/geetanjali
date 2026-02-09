export default function Contact(){
  return (
    <section
      id="contact"
      className="py-20 px-4 bg-gradient-to-br from-[#fff9e6] to-white"
    >
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-yellow-200 p-8 text-center">
        
        <h2 className="text-3xl text-[#d4a017] mb-4">Contact Us</h2>

        <p className="text-gray-700 mb-2">
          Mandafiya Sanwaliya Ji, Chittorgarh, Rajasthan
        </p>

        <p className="font-semibold mb-6">
          📞 +917073735257,+919636838042, +919602406072
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="tel:917073735257"
            className="px-6 py-2 rounded-full bg-[#d4a017] text-black hover:bg-[#ffe599]"
          >
            Call Now
          </a>
          <a
            href="https://wa.me/917073735257"
            className="px-6 py-2 rounded-full border border-[#d4a017] text-[#d4a017] hover:bg-[#fff4d1]"
          >
            WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
