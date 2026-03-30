import FrontPage from '../pages/FrontPage/FrontPage'
import About from '../pages/About/About'
import HelpPage from '../pages/HelpPage/HelpPage'
import SessionPage from '../pages/SessionPage/SessionPage'
import DetoxPage from '../pages/DetoxPage/DetoxPage'
import Dream from '../components/Dream/Dream'
import TherapyPage from '../pages/TherapyPage/TherapyPage'
import ArticlePage from '../pages/ArticlePage/ArticlePage'
import DostPage from '../pages/DostPage/DostPage'


function HomePage() {
  return (
    <div>
      <FrontPage />
      <About />
      <HelpPage />
      <SessionPage />
      <DetoxPage />
      <Dream />
      <TherapyPage />
      <img src="/heal.svg" alt="" className="w-full lg:block hidden" />
      <ArticlePage />
      <DostPage />
      <div className="bg-white p-8 lg:p-16">
        <h2 className="text-3xl text-[#0f4fa8] font-bold text-center">Z-MIND Feature Modules</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a href="/ai-triage" className="border border-[#0f4fa8] rounded-lg p-5 hover:shadow-lg">
            <h3 className="text-xl font-semibold">AI-assisted Triage</h3>
            <p>Quick analysis of emotional state and next step guidance.</p>
          </a>
          <a href="/self-assessment" className="border border-[#0f4fa8] rounded-lg p-5 hover:shadow-lg">
            <h3 className="text-xl font-semibold">Anonymous Self-Assessment</h3>
            <p>Interactive mental health risk scoring with anonymized answers.</p>
          </a>
          <a href="/tele-counseling" className="border border-[#0f4fa8] rounded-lg p-5 hover:shadow-lg">
            <h3 className="text-xl font-semibold">Tele-Counseling</h3>
            <p>Connect to licensed professionals across Zambia via voice or video.</p>
          </a>
          <a href="/youth-wellbeing" className="border border-[#0f4fa8] rounded-lg p-5 hover:shadow-lg">
            <h3 className="text-xl font-semibold">Youth Wellbeing</h3>
            <p>Digital wellbeing modules for schools and young people.</p>
          </a>
          <a href="/family-resilience" className="border border-[#0f4fa8] rounded-lg p-5 hover:shadow-lg">
            <h3 className="text-xl font-semibold">Family Resilience</h3>
            <p>Divorce recovery, co-parenting, child trauma and financial support.</p>
          </a>
          <a href="/data-observatory" className="border border-[#0f4fa8] rounded-lg p-5 hover:shadow-lg">
            <h3 className="text-xl font-semibold">Data Observatory</h3>
            <p>Policy dashboards with anonymized national mental health trends.</p>
          </a>
        </div>
      </div>
    </div>
  )
}

export default HomePage