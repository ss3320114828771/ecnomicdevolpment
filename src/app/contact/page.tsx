import React from 'react';
import AnimatedButtons from '@/components/AnimatedButtons';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#020617] pt-24 pb-12 px-4 relative overflow-hidden">
      {/* Advanced Gradient Motion Background */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
            Get In <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have questions about economic development initiatives or social support programs? Our team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Contact Form */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1">Full Name</label>
                  <input type="text" placeholder="hafiz sajid syed" className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 ml-1">Email Address</label>
                  <input type="email" placeholder="sajidsyedhafizsajidsyed@gmail.com" className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 ml-1">Message</label>
                <textarea rows={4} placeholder="How can we assist you?" className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all resize-none"></textarea>
              </div>
              <button className="w-full py-4 bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold rounded-xl shadow-[0_6px_0_rgb(159,18,57)] hover:shadow-[0_2px_0_rgb(159,18,57)] hover:translate-y-[4px] active:translate-y-[6px] active:shadow-none transition-all duration-150">
                Send Message
              </button>
            </form>
          </div>

          {/* Right Column: Directions & Info */}
          <div className="space-y-8">
            {/* Directions Map Placeholder */}
            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl group">
              <div className="h-64 bg-slate-800 relative flex items-center justify-center">
                {/* Visual Placeholder for Map */}
                <div className="absolute inset-0 opacity-40 group-hover:scale-110 transition-transform duration-1000">
                   <img src="/n5.jpeg" alt="Location Map" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10 text-center p-4">
                  <div className="inline-block p-3 bg-rose-500 rounded-full mb-2 animate-bounce">
                    📍
                  </div>
                  <p className="text-white font-bold text-lg drop-shadow-md">HQ: Financial District, Sector 7</p>
                  <p className="text-gray-300 text-sm">Economic Development Hub</p>
                </div>
              </div>
              <div className="p-6 bg-white/10 backdrop-blur-md">
                <h3 className="text-white font-bold mb-2">Office Hours</h3>
                <p className="text-gray-400 text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-400 text-sm">Weekend: Closed</p>
              </div>
            </div>

            {/* Contact Info Snippets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center space-x-4">
                <span className="text-2xl">📞 0308-4591993</span>
                <div>
                  <p className="text-xs text-gray-500">Phone 0923084591993</p>
                  <p className="text-white font-medium">+923084591993</p>
                </div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center space-x-4">
                <span className="text-2xl">✉️</span>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-white font-medium">support@ecodev.gov</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Integration */}
        <div className="mt-20">
          <h2 className="text-center text-2xl font-bold text-white mb-10">Follow Our Global Network</h2>
          <AnimatedButtons />
        </div>
      </div>
    </main>
  );
}