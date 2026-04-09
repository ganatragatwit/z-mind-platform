import React from 'react';
import { Link } from 'react-router-dom';

function Dost() {
    return (
        <div className='relative overflow-hidden bg-gradient-to-br from-[#ff9bb9] via-[#f16a9c] to-[#d24b83] text-center py-20 px-4 rounded-lg'>
          <div className="absolute inset-0 bg-white/10 blur-3xl" />
          <div className="relative z-10">
            <h2 className='text-4xl sm:text-5xl font-bold text-white'>Student Support Hub</h2>
            <p className='mt-4 text-xl text-black max-w-3xl mx-auto'>Affordable therapy and 24/7 AI companionship to guide students through stress, burnout, and academic pressure.</p>
            <Link to='/talk-with-ai'>
                <button className='mt-8 px-8 py-3 border-2 border-[#0f4fa8] text-[#0f4fa8] rounded-full bg-white hover:bg-[#f3f9ff] transition'>Talk with AI</button>
            </Link>
          </div>
        </div>
    );
}

export default Dost;
