import { Link } from 'react-router-dom';

function Session() {
  return (
    <div className='relative overflow-hidden bg-gradient-to-br from-[#1a5fc4] via-[#0f4fa8] to-[#0a3a7f] text-center py-20 px-4'>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(86,191,255,0.10),_transparent_25%)] pointer-events-none" />
      <div className="relative z-10">
        <h1 className='text-4xl sm:text-5xl font-black text-white'>Accepting Help Is The First Step</h1>
        <p className='mt-6 text-xl sm:text-2xl text-black max-w-2xl mx-auto'>At Z-MIND we make support simple and non-judgmental. Everyone can access guided pathways, coaching prompts, and adaptive resources for emotional recovery.</p>
        <div className='mt-10'>
          <Link to='/book-session'>
            <button className='px-8 py-3 text-2xl text-[#0f4fa8] border-2 border-[#0f4fa8] rounded-full bg-white hover:bg-[#f2f6ff] transition'>Book a session</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Session;
