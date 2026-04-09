import { Link } from 'react-router-dom';

function Dream() {
  return (
    <div className='relative overflow-hidden bg-gradient-to-br from-[#1a5fc4] via-[#0f4fa8] to-[#0a3a7f] py-24 px-4 sm:px-6 lg:px-8'>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(86,191,255,0.10),_transparent_25%)] pointer-events-none" />
      <div className="relative z-10 max-w-screen-xl mx-auto grid gap-10 items-center lg:grid-cols-[0.9fr_1.1fr] text-center lg:text-left">
        <div className='flex justify-center lg:justify-start'>
          <img src="/cartoon_dream.png" alt="Cartoon dream" className='w-80 max-w-full rounded-3xl shadow-2xl' />
        </div>
        <div>
          <h1 className='text-4xl sm:text-5xl font-extrabold text-white'>AI Based Dream Analyzer</h1>
          <p className='mt-4 text-lg sm:text-xl text-black max-w-3xl mx-auto lg:mx-0'>Get evidence-based interpretation of underlying themes and personal wellbeing signals through your dreams, with no images or media distractions.</p>
          <Link to='/dream-analyzer'>
            <button className='mt-8 px-7 py-3 text-xl rounded-full border-2 border-[#0f4fa8] text-[#0f4fa8] bg-white hover:bg-[#edf5ff] transition'>Start analysis</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dream;
