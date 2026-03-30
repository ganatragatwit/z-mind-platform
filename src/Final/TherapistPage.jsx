import { Link } from 'react-router-dom';

function TherapistPage() {
  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">Tele-Counseling</h1>
      <p className="mt-3 text-[#123f71]">Connect with professional counselors who are ready to help you in Zambia using voice, video and telephony channels.</p>
      <div className="mt-6">
        <Link to="/tele-counseling" className="inline-block px-5 py-2 bg-[#0f4fa8] text-white rounded-lg">Go to Tele-Counseling</Link>
      </div>
    </div>
  );
}

export default TherapistPage;
