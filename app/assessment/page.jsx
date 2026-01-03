"use client"
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'

const sections = [
  {
    id: 'Discovery',
    questions: [
      { id: 'Q1.1', text: 'We regularly talk to users (≥5 conversations/month) to understand their problems.' },
      { id: 'Q1.2', text: 'We have a clear, written problem statement and agreed primary customer segment.' },
      { id: 'Q1.3', text: 'Decisions are based on user evidence, not just internal opinions.' },
    ]
  },
  {
    id: 'Metrics',
    questions: [
      { id: 'Q2.1', text: 'We track a small set (3–5) core product metrics consistently.' },
      { id: 'Q2.2', text: 'We use a clear North Star Metric that reflects ongoing user value.' },
      { id: 'Q2.3', text: 'The team can easily access dashboards or weekly metric reports.' },
    ]
  },
  {
    id: 'GTM',
    questions: [
      { id: 'Q3.1', text: 'We have a clear ICP and positioning versus alternatives.' },
      { id: 'Q3.2', text: 'We know our top 1–2 acquisition channels and have run validation experiments.' },
      { id: 'Q3.3', text: 'We tested messages and know which value props resonate best.' },
    ]
  },
  {
    id: 'Execution',
    questions: [
      { id: 'Q4.1', text: 'We use a prioritisation framework and keep a focused 4–8 week roadmap.' },
      { id: 'Q4.2', text: 'We ship improvements at least every 2 weeks and learn from releases.' },
      { id: 'Q4.3', text: 'Product, design and engineering collaborate closely end-to-end.' },
    ]
  },
  {
    id: 'PMF',
    questions: [
      { id: 'Q5.1', text: 'Core users return and use the product regularly without heavy reminders.' },
      { id: 'Q5.2', text: 'Users would be very disappointed to lose the product or give high satisfaction scores.' },
      { id: 'Q5.3', text: 'We see organic pull: referrals, inbound requests, or seat expansion.' },
    ]
  },
]

const totalQuestions = sections.reduce((n, s)=> n + s.questions.length, 0)

export default function AssessmentPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [lead, setLead] = useState(null)

  useEffect(()=>{
    try {
      const raw = localStorage.getItem('pa_lead')
      if (raw) setLead(JSON.parse(raw))
    } catch {}
  }, [])

  const flat = useMemo(()=>{
    return sections.flatMap(sec => sec.questions.map(q => ({...q, section: sec.id})))
  }, [])

  const current = flat[step]
  const value = answers[current?.id] ?? null

  const setValue = (v) => setAnswers(prev => ({ ...prev, [current.id]: v }))

  const canNext = value !== null && value !== undefined

  const goNext = () => {
    if (!canNext) return
    setStep(s => Math.min(s + 1, totalQuestions - 1))
  }
  const goPrev = () => setStep(s => Math.max(s - 1, 0))

  const progressPct = Math.round(((step) / totalQuestions) * 100)

  const finish = () => {
    if (!canNext) return
    if (step < totalQuestions - 1) return
    const params = new URLSearchParams()
    Object.entries(answers).forEach(([k,v]) => params.append(k, String(v)))
    if (lead?.email) params.append('email', lead.email)
    if (lead?.firstName) params.append('firstName', lead.firstName)
    if (lead?.lastName) params.append('lastName', lead.lastName)
    window.location.href = `/result?${params.toString()}`
  }

  return (
    <main className="min-h-screen flex flex-col">
      <div className="h-1 bg-ff-600">
        <div className="h-full bg-ff-200 transition-all" style={{ width: `${progressPct}%`}} />
      </div>
      <section className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="absolute inset-0 bg-[#4d3a6d] -z-10" />
        <div className="w-full max-w-2xl mx-auto text-center">
          <div className="card p-8">
            <p className="text-sm text-ff-50/80 mb-2 uppercase">{current?.section}</p>
            <h2 className="text-2xl font-semibold mb-6">{current?.text}</h2>
            <div className="flex items-center justify-center gap-3 mb-8">
              {[1,2,3,4,5].map(n => (
                <button
                  key={n}
                  onClick={()=> setValue(n)}
                  className={`btn px-6 py-3 rounded-full border ${value===n? 'bg-ff-200 border-ff-200 text-white': 'bg-ff-600/50 border-ff-500 text-ff-50'} hover:bg-ff-500`}
                  aria-pressed={value===n}
                >{n}</button>
              ))}
            </div>
            <p className="text-xs text-ff-50/70 mb-6">1 = Strongly Disagree / Not at all • 5 = Strongly Agree / Fully in place</p>
            <div className="flex items-center justify-between">
              <button onClick={goPrev} disabled={step===0} className={`btn btn-secondary ${step===0? 'opacity-50 cursor-not-allowed':''}`}>Prev</button>
              {step < totalQuestions - 1 ? (
                <button onClick={goNext} disabled={!canNext} className={`btn btn-primary ${!canNext? 'opacity-50 cursor-not-allowed':''}`}>Next</button>
              ) : (
                <button onClick={finish} disabled={!canNext} className={`btn btn-primary ${!canNext? 'opacity-50 cursor-not-allowed':''}`}>See Results</button>
              )}
            </div>
          </div>
          <div className="mt-6 text-sm text-ff-50/70">Question {step+1} of {totalQuestions}</div>
        </div>
      </section>
    </main>
  )
}