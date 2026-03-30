import React from 'react';

const stats = [
  { label: 'Total Assessments', value: '152,432' },
  { label: 'Early Interventions', value: '24,198' },
  { label: 'Youth Reports', value: '10,512' },
  { label: 'Geographic Zones', value: '10 provinces' },
];

function DataObservatory() {
  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">National Mental Health Data Observatory</h1>
      <p className="mt-3 text-[#123f71]">Real-time anonymized trend mapping for policymakers, schools, and community health teams.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="border border-[#0f4fa8] rounded-lg p-4 bg-[#e7f1ff]">
            <div className="text-4xl font-bold text-[#0f4fa8]">{stat.value}</div>
            <div className="mt-1 text-[#0f4fa8]">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DataObservatory;
