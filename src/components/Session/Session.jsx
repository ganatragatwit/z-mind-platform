import React from 'react';
import { Link } from 'react-router-dom';

function Session() {
  return (
    <div className='bg-white text-center py-20 px-4'>
      <h1 className='text-4xl sm:text-5xl font-black text-[#0f4fa8]'>Accepting help is its own kind of Strength</h1>
      <p className='mt-6 text-xl sm:text-2xl text-[#264f93] max-w-2xl mx-auto'>At Z-MIND we make support simple and non-judgmental. Everyone can access guided pathways, coaching prompts, and adaptive resources for emotional recovery.</p>
      <div className='mt-10'>
        <Link to='/book-session'>
          <button className='px-8 py-3 text-2xl text-[#0f4fa8] border-2 border-[#0f4fa8] rounded-full bg-white hover:bg-[#f2f6ff] transition'>Book a session</button>
        </Link>
      </div>
    </div>
  );
}

export default Session;
