import React, { useState } from "react";

function Help() {
  const cards = [
    { text: "Me", link: "/my-questions", description: "Self-assessment for your own wellbeing." },
    { text: "A Friend", link: "/friend-questions", description: "Help a friend with confidential support recommendations." },
    { text: "A Family Member", link: "/family-questions", description: "Support a family member with family resilience guidance." },
  ];

  const [activeCard, setActiveCard] = useState(null);
  const [formData, setFormData] = useState({ name: "", issue: "", details: "" });
  const [showModal, setShowModal] = useState(false);

  const openModal = (card) => {
    setActiveCard(card);
    setFormData({ name: "", issue: "", details: "" });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setActiveCard(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Form submitted for ${activeCard.text}.\nName: ${formData.name}\nIssue: ${formData.issue}`);
    closeModal();
  };

  return (
    <div className="flex flex-col lg:flex-row justify-center items-start bg-[#f4f9ff] p-8 lg:p-16 rounded-xl shadow-lg">
      <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start">
        <img src="/Brain/Brain.svg" alt="brain" className="w-64 lg:w-72" />
        <div className="mt-6 text-4xl lg:text-6xl font-bold text-[#0f4fa8]">Who do you think needs help?</div>
        <p className="mt-4 text-[#0f4fa8] max-w-md">Choose one of the categories below and fill in a quick support form. We'll guide the next steps for that person.
        </p>
      </div>

      <div className="w-full lg:w-1/2 mt-8 lg:mt-0 grid gap-4">
        {cards.map((card) => (
          <button
            key={card.text}
            onClick={() => openModal(card)}
            className="text-left px-5 py-4 border border-[#0f4fa8] bg-white text-[#0f4fa8] rounded-lg hover:bg-[#e9f2ff] transition"
          >
            <div className="font-semibold text-xl">{card.text}</div>
            <div className="text-sm mt-1 text-[#264f93]">{card.description}</div>
          </button>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg p-6 shadow-2xl relative">
            <button onClick={closeModal} className="absolute top-4 right-4 text-[#0f4fa8] font-bold">✕</button>
            <h3 className="text-2xl font-bold text-[#0f4fa8]">{activeCard.text} Support Form</h3>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0f4fa8]">Name</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 border border-[#0f4fa8] rounded" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f4fa8]">Primary concern</label>
                <input type="text" value={formData.issue} onChange={(e) => setFormData({ ...formData, issue: e.target.value })} className="w-full px-3 py-2 border border-[#0f4fa8] rounded" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f4fa8]">Details</label>
                <textarea value={formData.details} onChange={(e) => setFormData({ ...formData, details: e.target.value })} className="w-full px-3 py-2 border border-[#0f4fa8] rounded" rows={4} required />
              </div>
              <button type="submit" className="px-5 py-2 bg-[#0f4fa8] text-white rounded-lg">Submit</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Help;
