"use client"
import Link from 'next/link'
import { MagnifyingGlass, ChartLineUp, Megaphone, Rocket, Heart } from '@phosphor-icons/react'

export default function LandingPage() {
  

  return (
    <main className="min-h-screen flex flex-col">
      <section className="relative px-6 py-16 min-h-screen flex items-center justify-center bg-white">
        <div className="w-full max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 place-items-center">
            <article className="space-y-6 text-center md:text-left max-w-[36rem]">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight" style={{color: '#240046'}}>Find your Product Maturity score</h1>
              <p className="text-[20px]" style={{color: '#240046'}}>Answer 10 quick questions to discover how ready your product is for real traction. It's quick and free.</p>
              <Link href="/assessment" aria-label="Start the free assessment" className="btn btn-primary !py-3 !px-8">Start the free assessment</Link>
            </article>
            <figure className="w-full max-w-[36rem] h-64 md:h-[28rem] rounded-xl overflow-hidden">
              <img src="/hero-image.png" alt="Product Maturity Assessment" className="w-full h-full object-cover" />
            </figure>
          </div>
        </div>
      </section>
      <section className="px-6 pt-[8%] pb-0 bg-[#4d3a6d]">
        <div className="max-w-[32.5rem] mx-auto text-center">
          <p className="text-base text-ff-50/80 uppercase">Why this assessment matters</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">See exactly what’s blocking your traction and execution</h2>
          <p className="mt-6 text-[20px] text-white leading-relaxed">
            Most early‑stage teams build, ship, and hope. This assessment shows you where your product is strong, where it’s fragile, and which levers will move the needle.
          </p>
        </div>
        <div className="mt-10 max-w-5xl mx-auto">
          <img src="/ipad_screen.png" alt="Assessment preview" className="w-full h-auto rounded-xl" />
        </div>
      </section>
      <section className="px-6 py-[8%] bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-ff-600">How it works</h2>
          <p className="mt-4 text-[20px] text-gray-700 max-w-[32.5rem] mx-auto">You'll answer 10 questions covering the 5 key areas that drive product‑market fit. Your answers are turned into a simple scorecard showing concrete next steps.</p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="mx-auto w-[120px] h-[120px] rounded-xl bg-[#4d3a6d] border border-ff-400 mb-4 flex items-center justify-center">
                <MagnifyingGlass size={64} color="#ddccfc" weight="bold" />
              </div>
              <p className="text-lg font-semibold text-ff-600">Discovery</p>
              <p className="text-[16px] text-gray-700">Understand your users’ real problems and context so you build on evidence.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-[120px] h-[120px] rounded-xl bg-[#4d3a6d] border border-ff-400 mb-4 flex items-center justify-center">
                <ChartLineUp size={64} color="#ddccfc" weight="bold" />
              </div>
              <p className="text-lg font-semibold text-ff-600">Metrics</p>
              <p className="text-[16px] text-gray-700">Define KPIs and a clear North Star Metric that show your progress.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-[120px] h-[120px] rounded-xl bg-[#4d3a6d] border border-ff-400 mb-4 flex items-center justify-center">
                <Megaphone size={64} color="#ddccfc" weight="bold" />
              </div>
              <p className="text-lg font-semibold text-ff-600">Go‑To‑Market</p>
              <p className="text-[16px] text-gray-700">Clarify your ICP, positioning and channels to generate opportunities.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-[120px] h-[120px] rounded-xl bg-[#4d3a6d] border border-ff-400 mb-4 flex items-center justify-center">
                <Rocket size={64} color="#ddccfc" weight="bold" />
              </div>
              <p className="text-lg font-semibold text-ff-600">Execution</p>
              <p className="text-[16px] text-gray-700">Align your team around a focused roadmap, and learn from every release.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-[120px] h-[120px] rounded-xl bg-[#4d3a6d] border border-ff-400 mb-4 flex items-center justify-center">
                <Heart size={64} color="#ddccfc" weight="bold" />
              </div>
              <p className="text-lg font-semibold text-ff-600">Product‑Market Fit</p>
              <p className="text-[16px] text-gray-700">See if there’s real pull, strong retention, usage, and word‑of‑mouth.</p>
            </div>
          </div>
          <p className="mt-10 text-[20px] font-semibold text-gray-700">Answer the questions, get your score, and know exactly what to do next.</p>
        </div>
      </section>
      <section className="px-6 py-[8%] bg-[#4d3a6d]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <article className="text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Who’s behind this assessment?</h2>
            <div className="mt-4 space-y-4 max-w-[36rem]">
              <p className="text-[20px] text-white leading-relaxed">Filippo Ferri is a Product Mentor who has worked with 50+ early‑stage startups in VC‑backed accelerator and pre‑accelerator programs.</p>
              <p className="text-[20px] text-white leading-relaxed">Instead of generic theory, you’ll see the same lenses used in live mentoring sessions: what investors look for, how strong product teams think, and which few changes actually unlock traction.</p>
            </div>
          </article>
          <figure className="w-full max-w-[36rem] aspect-square overflow-hidden">
            <img src="/filippo-ferri-assessment.png" alt="Founders working session" className="w-full h-full object-cover" />
          </figure>
        </div>
      </section>
      <section className="px-6 py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-ff-600 text-center">What founders and partners say</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex items-start gap-4">
              <img src="/luca-r.png" alt="Luca R." className="w-16 h-16 rounded-full border border-ff-400 object-cover" loading="lazy" />
              <div className="space-y-2">
                <p className="text-gray-700">“Before this, our roadmap was a backlog of ideas. In one session we turned it into a focused 6‑week plan tied to real metrics. It changed how we work as a team.”</p>
                <p className="text-ff-600 font-semibold">Luca R.</p>
                <p className="text-sm text-gray-600">Co‑Founder, B2B SaaS startup</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <img src="/sara-m.png" alt="Sara M." className="w-16 h-16 rounded-full border border-ff-400 object-cover" loading="lazy" />
              <div className="space-y-2">
                <p className="text-gray-700">“We finally understood why we weren’t getting traction: wrong ICP, wrong messaging. The assessment and follow‑up call gave us the clarity to relaunch our GTM with confidence.”</p>
                <p className="text-ff-600 font-semibold">Sara M.</p>
                <p className="text-sm text-gray-600">Founder, Early‑Stage Marketplace</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <img src="/marco-b.png" alt="Marco B." className="w-16 h-16 rounded-full border border-ff-400 object-cover" loading="lazy" />
              <div className="space-y-2">
                <p className="text-gray-700">“As a VC, I want founders to think in terms of hypotheses, experiments and metrics. This framework gets them there fast and makes product conversations much more concrete.”</p>
                <p className="text-ff-600 font-semibold">Marco B.</p>
                <p className="text-sm text-gray-600">Partner, Early‑Stage VC Fund</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <img src="/elena-k.png" alt="Elena K." className="w-16 h-16 rounded-full border border-ff-400 object-cover" loading="lazy" />
              <div className="space-y-2">
                <p className="text-gray-700">“The questions were simple, but the scorecard was brutal in a good way. We left with three very specific priorities and dropped a lot of noise from our backlog.”</p>
                <p className="text-ff-600 font-semibold">Elena K.</p>
                <p className="text-sm text-gray-600">CEO, Seed‑Stage SaaS</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      
      <section className="px-6 py-20 bg-[#4d3a6d]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm text-ff-50/80 uppercase">No slides, no pitch.</p>
          <h3 className="text-3xl font-bold mt-2">Are you ready to boost your PMF?</h3>
          <p className="text-[20px] text-white mt-4 max-w-[32.5rem] mx-auto">Complete the assessment and get a clear, honest snapshot of where your product stands today.</p>
          <Link href="/assessment" className="mt-6 btn btn-primary">I’m ready to take the scorecard</Link>
          <p className="mt-2 text-sm text-ff-50/80">It’s free and only takes 5 minutes</p>
        </div>
      </section>
      <footer className="px-6 py-8 text-center text-[16px] text-ff-50/70">Copyright 2026</footer>
    </main>
  )
}