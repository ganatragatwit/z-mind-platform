import React from 'react';
import { Link } from 'react-router-dom';

function Dream() {
  return (
    <div className='bg-white py-24 px-4 text-center'>
      <h1 className='text-4xl sm:text-5xl font-extrabold text-[#0f4fa8]'>Try our AI Based Dream Analyzer</h1>
      <p className='mt-4 text-lg sm:text-xl text-[#264f93] max-w-3xl mx-auto'>Get evidence-based interpretation of underlying themes and personal wellbeing signals through your dreams, with no images or media distractions.</p>
      <Link to='/dream-analyzer'>
        <button className='mt-8 px-7 py-3 text-xl rounded-full border-2 border-[#0f4fa8] text-[#0f4fa8] bg-white hover:bg-[#edf5ff] transition'>Start analysis</button>
      </Link>
    </div>
  );
}

export default Dream;
