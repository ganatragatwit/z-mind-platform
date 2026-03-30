import React from 'react';
import { Link } from 'react-router-dom';

function Therapy() {
    return (
        <div className="bg-white py-24 px-4 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0f4fa8]">Try Our Audio & Video Therapy</h2>
            <p className="mt-4 text-lg sm:text-xl text-[#264f93] max-w-3xl mx-auto">Experience clinically designed audio sessions and guided techniques with no embedded videos or images.</p>
            <Link to='/audio-video-therapy'>
                <button className="mt-8 px-10 py-3 text-xl border-2 border-[#0f4fa8] text-[#0f4fa8] rounded-full bg-white hover:bg-[#edf5ff] transition">Try Now</button>
            </Link>
        </div>
    );
}

export default Therapy;
