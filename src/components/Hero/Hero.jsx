import React from 'react';
import "./star.css";

function Hero() {
  return (
    <section className="theme-clue md:rounded-bl-[180px] lg:rounded-bl-[260px] shadow-shd">
      <div className="flex flex-col justify-center items-center px-4 lg:px-0 py-16">
        <div className="text-white mt-8 lg:mt-14 text-center max-w-2xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black">Z-MIND: Zambia National Digital Mental Health Ecosystem</h1>
          <p className="mt-4 text-lg sm:text-xl text-[#b8dac8]">A secure multi-channel platform for family resilience, youth protection, and data-driven wellbeing.</p>
          <p className="mt-6 text-base sm:text-lg text-[#cfe8ef]">AI triage, anonymous assessment, tele-counseling, USSD + WhatsApp access, and a National Mental Health Data Observatory. Built with the Zambian Cybersecurity Initiative Foundation aesthetic.</p>
          <button className="mt-8 px-6 py-3 rounded-full text-lg bg-white text-[#0f4fa8] font-bold hover:opacity-90 transition">Explore Z-MIND</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
