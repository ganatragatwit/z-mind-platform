const AboutUs = () => {
  return (
    <div className='theme-white min-h-screen p-6 lg:p-14'>
      <div className='max-w-6xl mx-auto space-y-8'>
        <div className='text-center'>
          <p className='text-sm uppercase tracking-widest text-[#f2b819] font-semibold'>Zambia Cybersecurity Initiative Foundation</p>
          <h1 className='text-4xl lg:text-6xl font-black mt-2'>Z-MIND: National Digital Mental Health & Wellbeing Ecosystem</h1>
          <p className='mt-4 text-lg text-[#d5e7ec]'>Integrating AI triage, anonymous screening, tele-counseling, youth protection and policy observatory for Zambia&apos;s nationwide mental health resilience.</p>
        </div>
        <div className='grid gap-4 lg:grid-cols-2'>
          <div className='rounded-xl border border-[#0d6552] bg-[#0c2f3d] p-6'>
            <h2 className='text-2xl font-bold text-[#f9d22d]'>Strategic Pillars</h2>
            <ul className='mt-3 list-disc list-inside space-y-2 text-[#c5e2ec]'>
              <li>AI emotional wellness chatbot + local language support</li>
              <li>Anonymous mental health screening & case tracking</li>
              <li>Tele-counseling, USSD, WhatsApp chatbot, toll-free access</li>
              <li>Youth digital wellbeing & school integration</li>
              <li>Divorce/family resilience & workplace wellness modules</li>
              <li>National Mental Health Data Observatory for evidence-based policy</li>
            </ul>
          </div>
          <div className='rounded-xl border border-[#4a8e92] bg-[#0f3440] p-6'>
            <h2 className='text-2xl font-bold text-[#f9d22d]'>National Impact</h2>
            <p className='mt-3 text-[#c9e7ee]'>500,000+ beneficiaries in 3 years, including underserved rural communities, through multi-channel inclusion (mobile, web, USSD, WhatsApp, toll-free).</p>
            <p className='mt-3 text-[#c9e7ee]'>Focus areas: stigma reduction, early detection, family resilience, youth protection, economic stress mitigation, and policy dashboards.</p>
          </div>
        </div>

        <div className='bg-[#092a33] border border-[#1f8b69] rounded-xl p-6 text-[#cfe5ed]'>
          <h2 className='text-2xl font-bold text-[#f9d22d]'>How We Show Zambian Cybersecurity Aesthetics</h2>
          <ul className='mt-3 list-disc list-inside space-y-2'>
            <li>Dark teal and green palette inspired by Zambian flag and cybersecurity branding</li>
            <li>Bold, modern typography and high-contrast UI for accessibility</li>
            <li>Clear data-driven layouts, trust-focused sections, and governance emphasis</li>
          </ul>
        </div>

        <div className='grid gap-4 lg:grid-cols-2'>
          <div className='rounded-xl bg-[#053041] border border-[#1d6f82] p-6'>
            <h3 className='text-xl font-semibold text-[#f9d22d]'>Implementation Roadmap</h3>
            <p className='mt-2 text-[#c5e8f0]'>Phase 1: design, partnership, pilot in Lusaka/Copperbelt. Phase 2: national scale, schools, telecom zero-rating, awareness. Phase 3: observatory scaling, regional SADC expansion.</p>
          </div>
          <div className='rounded-xl bg-[#053041] border border-[#1d6f82] p-6'>
            <h3 className='text-xl font-semibold text-[#f9d22d]'>Key Metrics</h3>
            <p className='mt-2 text-[#c5e8f0]'>Users onboarded, screenings completed, referral rates, reduction in crisis incidents, youth digital harm reports, coverage across provinces.</p>
          </div>
        </div>

        <div className='text-center text-sm text-[#9cc8d4]'>
          <span className='font-semibold'>Z-MIND</span> is a national resilience architecture for Zambia. This platform bridges mental health, family support, youth protection, digital safety, and policy intelligence in one cohesive ecosystem.
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
