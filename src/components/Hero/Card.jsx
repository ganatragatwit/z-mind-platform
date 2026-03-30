import React from 'react';

function Card() {
    const features = [
        { title: 'AI Triage', description: 'Self-guided emotional check-in with risk advisories.' },
        { title: 'Self-Assessment', description: 'Anonymous mental health scoring and reflection.' },
        { title: 'Tele-Counseling', description: 'Direct counselor contact for coaching and crisis support.' },
        { title: 'Youth Wellbeing', description: 'Digital safety and resilience modules for learners.' },
        { title: 'Family Resilience', description: 'Support pathways for divorce and family stability.' },
        { title: 'Data Observatory', description: 'Policy-ready anonymized insights dashboard.' },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 p-4">
            {features.map((feature, idx) => (
                <div key={idx} className="border border-[#0f4fa8] rounded-2xl p-5 bg-white shadow-lg">
                    <h3 className="text-xl font-bold text-[#0f4fa8]">{feature.title}</h3>
                    <p className="mt-2 text-[#264f93]">{feature.description}</p>
                </div>
            ))}
        </div>
    );
}

export default Card;
