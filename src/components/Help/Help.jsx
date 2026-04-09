import { useState } from "react";

function Help() {
  const cards = [
    { text: "Me", description: "Self-assessment for your own wellbeing.", icon: "/cartoon_mirror.png" },
    { text: "A Friend", description: "Help a friend with confidential support recommendations.", icon: "/cartoon_teddies.png" },
    { text: "A Family Member", description: "Support a family member with family resilience guidance.", icon: "/cartoon_mom_hugging_child.png" },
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
    <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#ff9bb9] via-[#f16a9c] to-[#d24b83] p-8 lg:p-16 shadow-[0_35px_95px_rgba(241,106,156,0.18)]">
      <div className="absolute inset-x-0 top-0 h-40 bg-white/10 blur-3xl" />
      <div className="relative space-y-10">
        <div className="flex flex-col justify-center">
          <span className="inline-flex rounded-full border border-gray-300 bg-gray-200 px-4 py-2 text-sm text-gray-700 mb-4">Quick support triage</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white">Who Needs Help?</h2>
          <p className="mt-5 max-w-3xl text-lg text-black/90">Choose one of the options and complete a brief form. Z-MIND will guide the next step with discrete support and clear care direction.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-3xl border border-white/20 bg-white/10 p-4 text-white/90">
            <div className="text-2xl font-bold">01</div>
            <p className="mt-2 text-sm text-black/90">Select who needs support.</p>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-4 text-white/90">
            <div className="text-2xl font-bold">02</div>
            <p className="mt-2 text-sm text-black/90">Share the key concern confidentially.</p>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-4 text-white/90">
            <div className="text-2xl font-bold">03</div>
            <p className="mt-2 text-sm text-black/90">Receive tailored guidance instantly.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {cards.map((card) => (
            <button
              key={card.text}
              onClick={() => openModal(card)}
              className="w-full rounded-3xl border border-white/25 bg-white p-6 text-center text-[#0f4fa8] shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center gap-4">
                <div>
                  <div className="text-xl font-semibold">{card.text}</div>
                  <div className="mt-2 text-sm text-slate-600">{card.description}</div>
                </div>
                <img src={card.icon} alt={`${card.text} icon`} className="h-32 w-32 object-contain" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 px-4">
          <div className="relative w-full max-w-xl rounded-[32px] bg-white p-8 shadow-2xl">
            <button onClick={closeModal} aria-label="Close form" className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xl font-bold text-[#0f4fa8] shadow-sm hover:bg-slate-200">
              ✕
            </button>
            <h3 className="text-3xl font-bold text-[#0f4fa8]">{activeCard.text} Support Form</h3>
            <p className="mt-3 text-sm text-slate-600">Share a few details and we’ll help you find the right next step.</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Name</span>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-[#0f4fa8] focus:ring-2 focus:ring-[#0f4fa8]/20" required />
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  <span>Primary concern</span>
                  <input type="text" value={formData.issue} onChange={(e) => setFormData({ ...formData, issue: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-[#0f4fa8] focus:ring-2 focus:ring-[#0f4fa8]/20" required />
                </label>
              </div>
              <label className="space-y-2 text-sm text-slate-700">
                <span>Details</span>
                <textarea value={formData.details} onChange={(e) => setFormData({ ...formData, details: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-[#0f4fa8] focus:ring-2 focus:ring-[#0f4fa8]/20" rows={5} required />
              </label>
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-[#0f4fa8] px-6 py-3 text-white transition hover:bg-[#0d3f87]">Submit request</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Help;
