import React from 'react';

const modules = [
  { title: 'Digital Balance', detail: 'Daily screen-time tracking + mindful breaks.' },
  { title: 'Cyberbullying Resilience', detail: 'Report and guided coping strategies.' },
  { title: 'Emotional Intelligence Games', detail: 'Interactive mini-challenges for self-awareness.' },
  { title: 'Safe Social Media Practice', detail: 'Digital literacy tips and content filters.' },
];

function YouthWellbeing() {
  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">Youth Digital Wellbeing Modules</h1>
      <p className="mt-3 text-[#123f71]">Designed for Grades 7-12 and tertiary learners, with education dashboards and at-home reflections.</p>
      <div className="mt-6 space-y-4">
        {modules.map((module, idx) => (
          <div key={idx} className="p-4 border border-[#0f4fa8] bg-[#e7f1ff] rounded-lg">
            <h3 className="text-xl font-semibold text-[#0f4fa8]">{module.title}</h3>
            <p>{module.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default YouthWellbeing;
