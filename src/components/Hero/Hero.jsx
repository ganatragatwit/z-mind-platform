import React from 'react';
import "./star.css";

function Hero() {
  return (
    <section className="relative overflow-hidden theme-clue shadow-shd">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.20),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(86,191,255,0.18),_transparent_20%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 lg:py-28">
        <div className="grid gap-12 items-center lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col justify-center text-center lg:text-left">
            <div className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-sm">
              Zambia national wellbeing platform powered by Z-MIND
            </div>
            <h1 className="mt-8 text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">Z-MIND: Zambia’s National Digital Mental Health Ecosystem</h1>
            <p className="mt-6 max-w-3xl text-base sm:text-lg text-[#cfe8ef]">A secure, inclusive support network for family resilience, youth protection, anonymous mental health screening, tele-counseling and national data insights.</p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="/about-us" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-lg font-semibold text-[#0f4fa8] shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-slate-100">Explore Z-MIND</a>
              <a href="/book-session" className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 px-8 py-3 text-lg font-semibold text-white transition hover:border-white hover:bg-white/15">Request support</a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img src="/cartoon_brain.png" alt="Cartoon brain" className="w-72 max-w-full rounded-3xl shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
