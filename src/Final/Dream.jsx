import { Link } from 'react-router-dom';

function Dream() {
  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">AI-Assisted Triage</h1>
      <p className="mt-3 text-[#123f71]">Use this module for real-time mental health risk insights based on your current symptoms and feelings.</p>
      <div className="mt-6">
        <Link to="/ai-triage" className="inline-block px-5 py-2 bg-[#0f4fa8] text-white rounded-lg">Go to AI Triage</Link>
      </div>
    </div>
  );
}

export default Dream;
