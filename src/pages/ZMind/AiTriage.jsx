import React, { useState } from 'react';

function AiTriage() {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = symptoms.toLowerCase();
    let score = 0;
    ['anx', 'depress', 'suicid', 'panic', 'isolat', 'troubl', 'stres'].forEach((key) => {
      if (text.includes(key)) score += 1;
    });
    if (score >= 4) setResult('High risk: Please seek immediate professional tele-counseling.');
    else if (score >= 2) setResult('Moderate risk: Monitor symptoms and consider follow-up with a counsellor.');
    else setResult('Low risk: Continue self-care and check back with periodic assessments.');
  };

  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">AI-assisted Mental Health Triage</h1>
      <p className="mt-4 text-[#123f71]">Enter your feelings and experiences; our triage engine provides the risk pointer and connects you to the right pathway.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <textarea
          className="w-full h-36 border border-[#0f4fa8] rounded-lg p-3 text-[#0f4fa8]"
          placeholder="I am feeling..."
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
        />
        <button className="px-5 py-2 bg-[#0f4fa8] text-white rounded-lg" type="submit">Analyze</button>
      </form>
      {result && <div className="mt-5 p-4 bg-[#d9e6ff] border border-[#90b5ff] rounded-lg">{result}</div>}
    </div>
  );
}

export default AiTriage;
