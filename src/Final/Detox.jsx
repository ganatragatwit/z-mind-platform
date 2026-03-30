import { Link } from 'react-router-dom';

function Detox() {
  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">Youth Digital Wellbeing</h1>
      <p className="mt-3 text-[#123f71]">Digital detox designed for safe digital habits and balanced screen-time.
      </p>
      <div className="mt-6">
        <Link to="/youth-wellbeing" className="inline-block px-5 py-2 bg-[#0f4fa8] text-white rounded-lg">Go to Youth Wellbeing</Link>
      </div>
    </div>
  );
}

export default Detox;
