export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f172a] overflow-x-hidden pt-20">
      {/* Animated Background Blob */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20">
        <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
          Economic <span className="text-emerald-400">Development</span>
        </h2>
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Analyzing the intersection of social stability and national growth.
        </p>

        {/* 3D Multi-colored Buttons */}
        <div className="flex flex-wrap justify-center gap-6">
          <button className="px-8 py-4 bg-gradient-to-br from-blue-600 to-blue-400 text-white rounded-xl shadow-[0_9px_0_rgb(30,58,138)] hover:shadow-[0_5px_0_rgb(30,58,138)] hover:translate-y-[4px] transition-all font-bold">
            YouTube
          </button>
          <button className="px-8 py-4 bg-gradient-to-br from-green-600 to-green-400 text-white rounded-xl shadow-[0_9px_0_rgb(20,83,45)] hover:shadow-[0_5px_0_rgb(20,83,45)] hover:translate-y-[4px] transition-all font-bold">
            WhatsApp
          </button>
          <button className="px-8 py-4 bg-gradient-to-br from-gray-800 to-gray-600 text-white rounded-xl shadow-[0_9px_0_rgb(0,0,0)] hover:shadow-[0_5px_0_rgb(0,0,0)] hover:translate-y-[4px] transition-all font-bold">
            GitHub
          </button>
          <button className="px-8 py-4 bg-gradient-to-br from-sky-500 to-sky-300 text-white rounded-xl shadow-[0_9px_0_rgb(7,89,133)] hover:shadow-[0_5px_0_rgb(7,89,133)] hover:translate-y-[4px] transition-all font-bold">
            Twitter
          </button>
        </div>
      </div>

      {/* Image Gallery Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 p-10">
        {['n1.jpeg', 'n2.jpeg', 'ne.jpeg', 'n3.jpeg', 'n4.jpeg'].map((img, i) => (
          <div key={i} className="group relative overflow-hidden rounded-2xl h-64 shadow-2xl">
            <img src={`/${img}`} alt="Eco Dev" className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
              <span className="text-white font-semibold">Development Stage {i + 1}</span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}