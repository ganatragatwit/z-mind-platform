import React from 'react';
import { Link } from 'react-router-dom';

function Detox() {
  return (
    <div className='bg-[#f16a9c] text-center py-16 px-4'>
      <h2 className='text-4xl sm:text-5xl font-bold text-white'>Digital Detox</h2>
      <p className='mt-4 text-xl text-black max-w-3xl mx-auto'>Reset your digital habits with simple guided routines for screen balance and mindfulness. No media required.</p>
      <Link to='/digital-detox'>
        <button className='mt-8 px-8 py-3 rounded-full border-2 border-[#0f4fa8] text-[#0f4fa8] bg-white hover:bg-[#f4f9ff] transition'>Start now</button>
      </Link>
    </div>
  );
}

export default Detox;
