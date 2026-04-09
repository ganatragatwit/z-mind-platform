import { Link } from 'react-router-dom'
import FrontPage from '../pages/FrontPage/FrontPage'
import About from '../pages/About/About'
import HelpPage from '../pages/HelpPage/HelpPage'
import SessionPage from '../pages/SessionPage/SessionPage'
import DetoxPage from '../pages/DetoxPage/DetoxPage'
import Dream from '../components/Dream/Dream'
import TherapyPage from '../pages/TherapyPage/TherapyPage'
import ArticlePage from '../pages/ArticlePage/ArticlePage'
import DostPage from '../pages/DostPage/DostPage'

const Separator = () => (
  <div className="mx-auto h-1 w-40 rounded-full bg-gradient-to-r from-[#3f64b3] via-[#62b6ff] to-[#e66ba3] shadow-lg" />
)

function HomePage() {
  return (
    <div className="space-y-12">
      <section className="overflow-hidden">
        <FrontPage />
      </section>

      <Separator />

      <section className="overflow-hidden">
        <About />
      </section>

      <Separator />

      <section className="overflow-hidden">
        <HelpPage />
      </section>

      <Separator />

      <section className="overflow-hidden">
        <SessionPage />
      </section>

      <Separator />

      <section className="overflow-hidden">
        <DetoxPage />
      </section>

      <Separator />

      <section className="overflow-hidden">
        <Dream />
      </section>

      <Separator />

      <section className="overflow-hidden">
        <TherapyPage />
      </section>

      <Separator />

      <section className="overflow-hidden">
        <ArticlePage />
      </section>

      <Separator />

      <section className="overflow-hidden">
        <DostPage />
      </section>

      <Separator />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a5fc4] via-[#0f4fa8] to-[#0a3a7f] py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(86,191,255,0.10),_transparent_25%)] pointer-events-none" />
        <div className="relative z-10 max-w-screen-xl mx-auto px-4">
          <h2 className="text-3xl text-white font-bold text-center">Z-MIND Feature Modules</h2>
          <p className="mt-4 text-center text-[#d6e9ff] max-w-3xl mx-auto">
            A trusted Z-MIND ecosystem for mental wellbeing, family resilience, youth support and national policy insights.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link to="/ai-triage" className="group bg-white border border-[#0f4fa8] text-black rounded-3xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-transform duration-200">
              <h3 className="text-xl font-semibold text-[#0f4fa8]">AI-assisted Triage</h3>
              <p className="mt-3 text-sm text-[#2a3f65]">Quick analysis of emotional state and next step guidance.</p>
            </Link>
            <Link to="/self-assessment" className="group bg-white border border-[#0f4fa8] text-black rounded-3xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-transform duration-200">
              <h3 className="text-xl font-semibold text-[#0f4fa8]">Anonymous Self-Assessment</h3>
              <p className="mt-3 text-sm text-[#2a3f65]">Interactive mental health risk scoring with anonymized answers.</p>
            </Link>
            <Link to="/tele-counseling" className="group bg-white border border-[#0f4fa8] text-black rounded-3xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-transform duration-200">
              <h3 className="text-xl font-semibold text-[#0f4fa8]">Tele-Counseling</h3>
              <p className="mt-3 text-sm text-[#2a3f65]">Connect to licensed professionals across Zambia via voice or video.</p>
            </Link>
            <Link to="/youth-wellbeing" className="group bg-white border border-[#0f4fa8] text-black rounded-3xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-transform duration-200">
              <h3 className="text-xl font-semibold text-[#0f4fa8]">Youth Wellbeing</h3>
              <p className="mt-3 text-sm text-[#2a3f65]">Digital wellbeing modules for schools and young people.</p>
            </Link>
            <Link to="/family-resilience" className="group bg-white border border-[#0f4fa8] text-black rounded-3xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-transform duration-200">
              <h3 className="text-xl font-semibold text-[#0f4fa8]">Family Resilience</h3>
              <p className="mt-3 text-sm text-[#2a3f65]">Divorce recovery, co-parenting, child trauma and financial support.</p>
            </Link>
            <Link to="/data-observatory" className="group bg-white border border-[#0f4fa8] text-black rounded-3xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-transform duration-200">
              <h3 className="text-xl font-semibold text-[#0f4fa8]">Data Observatory</h3>
              <p className="mt-3 text-sm text-[#2a3f65]">Policy dashboards with anonymized national mental health trends.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage