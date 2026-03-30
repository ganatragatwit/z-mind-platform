import React from 'react';

const advisors = [
  { name: 'Moses Ngoma', role: 'Licensed Counsellor', channel: 'WhatsApp: +260 96 123 4567' },
  { name: 'Lillian Banda', role: 'Family Therapist', channel: 'Telephone: +260 97 234 5678' },
  { name: 'James Mutale', role: 'Youth Psychologist', channel: 'Video session booking' },
];

function TeleCounseling() {
  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">Tele-Counseling Services</h1>
      <p className="mt-3 text-[#123f71]">Select an available counselor and connect via the recommended channel. Free first session for Z-MIND participants.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {advisors.map((advisor, idx) => (
          <div key={idx} className="p-4 border border-[#0f4fa8] rounded-lg bg-[#e7f1ff]">
            <h3 className="text-xl font-semibold text-[#0f4fa8]">{advisor.name}</h3>
            <p>{advisor.role}</p>
            <p className="mt-2 font-medium">{advisor.channel}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeleCounseling;
