import React from 'react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#020617] pt-24 pb-12 px-4 relative overflow-hidden">
      {/* Advanced Animated Background Bulbs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-emerald-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Economic <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Development</span> & Society
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Understanding the delicate balance between financial growth and the social stability of a nation.
          </p>
        </div>

        {/* 3D Glassmorphism Content Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section 1: Economic Development */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl hover:border-emerald-500/50 transition-colors duration-500">
            <h2 className="text-3xl font-bold text-emerald-400 mb-4">The Pillar of Prosperity</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Economic development is a multi-dimensional process involving major changes in social structures, popular attitudes, and national institutions, as well as the acceleration of economic growth.
              </p>
              <ul className="list-disc list-inside space-y-2 text-emerald-100/80">
                <li>Reduction of inequality and poverty</li>
                <li>Expansion of human capital and education</li>
                <li>Sustainable infrastructure modernization</li>
              </ul>
              <div className="mt-6 rounded-2xl overflow-hidden shadow-lg border border-white/10">
                <img src="/n1.jpeg" alt="Economic Growth" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </div>

          {/* Section 2: Social Impact (Domestic Violence) */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl hover:border-red-500/50 transition-colors duration-500">
            <h2 className="text-3xl font-bold text-red-400 mb-4">Social Barriers to Growth</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                The increasing trend of domestic violence within society acts as a severe anchor against national progress. It creates a cycle of trauma that impacts the workforce and public resources.
              </p>
              <blockquote className="border-l-4 border-red-500 pl-4 italic bg-red-500/10 py-2 rounded-r-lg">
                "Violence in the home is a direct tax on a country's future productivity and human dignity."
              </blockquote>
              <div className="mt-6 rounded-2xl overflow-hidden shadow-lg border border-white/10">
                <img src="/n2.jpeg" alt="Social Stability" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Image Grid Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Visual Progress Indicators</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="h-64 rounded-2xl overflow-hidden"><img src="/ne.jpeg" className="w-full h-full object-cover" alt="Economic Indicator" /></div>
            <div className="h-64 rounded-2xl overflow-hidden"><img src="/n3.jpeg" className="w-full h-full object-cover" alt="Community" /></div>
            <div className="h-64 rounded-2xl overflow-hidden md:col-span-1 col-span-2"><img src="/n4.jpeg" className="w-full h-full object-cover" alt="Development" /></div>
          </div>
        </div>
      </div>
    </main>
  );
}