import React, { useState } from 'react';

function SelfAssessment() {
  const questions = [
    'I have trouble sleeping',
    'I feel anxious in social situations',
    'I feel hopeless sometimes',
    'I have difficulty concentrating',
    'I feel more irritable than usual',
  ];
  const [answers, setAnswers] = useState(Array(questions.length).fill(0));
  const [score, setScore] = useState(null);

  const handleChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = Number(value);
    setAnswers(newAnswers);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const total = answers.reduce((acc, curr) => acc + curr, 0);
    setScore(total);
  };

  return (
    <div className="p-8 sm:p-16 theme-white min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0f4fa8]">Anonymous Self-Assessment</h1>
      <p className="mt-3 text-[#123f71]">Rate each statement and get your current wellbeing score.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {questions.map((q, i) => (
          <div key={i} className="space-y-2">
            <p>{q}</p>
            <select
              className="border border-[#0f4fa8] rounded-lg px-2 py-1"
              value={answers[i]}
              onChange={(e) => handleChange(i, e.target.value)}
            >
              <option value={0}>Never</option>
              <option value={1}>Sometimes</option>
              <option value={2}>Often</option>
              <option value={3}>Almost always</option>
            </select>
          </div>
        ))}

        <button className="px-5 py-2 bg-[#0f4fa8] text-white rounded-lg" type="submit">Submit</button>
      </form>
      {score !== null && (
        <div className="mt-5 p-4 rounded-lg bg-[#d9e6ff] border border-[#90b5ff]">
          Your score: {score} - {score <= 4 ? 'Low' : score <= 8 ? 'Moderate' : 'High'} need.
        </div>
      )}
    </div>
  );
}

export default SelfAssessment;
