import { Link } from 'react-router-dom';

function Therapy() {
    return (
        <div className="relative overflow-hidden bg-gradient-to-br from-[#ff9bb9] via-[#f16a9c] to-[#d24b83] py-24 px-4 sm:px-6 lg:px-8 rounded-lg">
          <div className="absolute inset-0 bg-white/10 blur-3xl" />
          <div className="relative z-10 max-w-screen-xl mx-auto grid gap-10 items-center lg:grid-cols-[0.9fr_1.1fr] text-center lg:text-left">
            <div className='flex justify-center lg:justify-start'>
              <img src="/cartoon_headphones.png" alt="Cartoon headphones" className='w-80 max-w-full rounded-3xl shadow-2xl' />
            </div>
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white">Audio & Video Therapy</h2>
              <p className="mt-4 text-lg sm:text-xl text-black max-w-3xl mx-auto lg:mx-0">Experience clinically designed audio sessions and guided techniques with no embedded videos or images.</p>
              <Link to='/audio-video-therapy'>
                <button className="mt-8 px-10 py-3 text-xl border-2 border-[#0f4fa8] text-[#0f4fa8] rounded-full bg-white hover:bg-[#edf5ff] transition">Try Now</button>
              </Link>
            </div>
          </div>
        </div>
    );
}

export default Therapy;
