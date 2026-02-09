'use client'; // Error components must be Client Components

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service if needed
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[#020617] flex items-center justify-center px-6 relative overflow-hidden">
      {/* Advanced Animated Poly-colored Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-600/20 rounded-full blur-[100px] animate-pulse delay-700"></div>

      <div className="relative z-10 text-center max-w-2xl">
        {/* 3D Animated Error Icon */}
        <div className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 shadow-[0_0_50px_rgba(244,63,94,0.3)] animate-bounce">
          <span className="text-white text-5xl font-bold">!</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
          SYSTEM <span className="text-rose-500">ERROR</span>
        </h1>
        
        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
          The economic data stream was interrupted. This might be due to a connection glitch or a temporary server synchronization issue.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* 3D "Try Again" Button */}
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-br from-rose-600 to-rose-400 text-white font-bold rounded-2xl shadow-[0_9px_0_rgb(159,18,57)] hover:shadow-[0_5px_0_rgb(159,18,57)] hover:translate-y-[4px] active:translate-y-[7px] active:shadow-none transition-all duration-150"
          >
            Attempt Recovery
          </button>

          {/* 3D "Home" Button */}
          <Link
            href="/"
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-br from-slate-700 to-slate-500 text-white font-bold rounded-2xl shadow-[0_9px_0_rgb(30,41,59)] hover:shadow-[0_5px_0_rgb(30,41,59)] hover:translate-y-[4px] active:translate-y-[7px] active:shadow-none transition-all duration-150 text-center"
          >
            Return Home
          </Link>
        </div>

        {/* Technical Error Code Display */}
        <div className="mt-12 p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <p className="text-xs font-mono text-gray-500">
            ERROR_DIGEST: {error.digest || "NX_ECON_SYS_404"}
          </p>
        </div>
      </div>
    </main>
  );
}