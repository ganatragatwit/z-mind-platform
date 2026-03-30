import { Link } from 'react-router-dom';

function Talk() {
  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">Family Resilience Hub</h1>
      <p className="mt-3 text-[#123f71]">Support for separation recovery, co-parenting and child trauma support.
      </p>
      <div className="mt-6">
        <Link to="/family-resilience" className="inline-block px-5 py-2 bg-[#0f4fa8] text-white rounded-lg">Go to Family Resilience</Link>
      </div>
    </div>
  );
}

export default Talk;
