"use client"
import { useMemo, useEffect, useState } from 'react'
import { MagnifyingGlass, ChartLineUp, Megaphone, Rocket, Heart } from '@phosphor-icons/react'

const sections = {
  Discovery: ['Q1.1','Q1.2','Q1.3'],
  Metrics: ['Q2.1','Q2.2','Q2.3'],
  GTM: ['Q3.1','Q3.2','Q3.3'],
  Execution: ['Q4.1','Q4.2','Q4.3'],
  PMF: ['Q5.1','Q5.2','Q5.3'],
}

function parseParams() {
  if (typeof window === 'undefined') return {}
  const u = new URLSearchParams(window.location.search)
  const obj = {}
  u.forEach((v,k)=> obj[k]=v)
  return obj
}

function RadarChart({ values, labels=[], size=280, theme='dark' }) {
  const n = values.length
  const cx = size/2
  const cy = size/2
  const r = (size/2) - 16
  const angles = new Array(n).fill(0).map((_, i)=> -Math.PI/2 + (i * 2*Math.PI / n))
  const pts = values.map((v, i)=> {
    const rr = r * Math.max(0, Math.min(1, v))
    return [cx + rr * Math.cos(angles[i]), cy + rr * Math.sin(angles[i])]
  })
  const outer = new Array(n).fill(0).map((_, i)=> [cx + r * Math.cos(angles[i]), cy + r * Math.sin(angles[i])])
  const ring = (f)=> new Array(n).fill(0).map((_, i)=> [cx + r*f * Math.cos(angles[i]), cy + r*f * Math.sin(angles[i])])
  const toPath = (arr)=> arr.map(([x,y])=> `${x},${y}`).join(' ')
  const lc = theme==='light' ? '#240046' : '#ffffff'
  const grid1 = theme==='light' ? 'rgba(36,0,70,0.3)' : 'rgba(255,255,255,0.4)'
  const grid2 = theme==='light' ? 'rgba(36,0,70,0.25)' : 'rgba(255,255,255,0.3)'
  const grid3 = theme==='light' ? 'rgba(36,0,70,0.2)' : 'rgba(255,255,255,0.2)'
  const ray = theme==='light' ? 'rgba(36,0,70,0.25)' : 'rgba(255,255,255,0.25)'
  const polyFill = theme==='light' ? 'rgba(36,0,70,0.15)' : 'rgba(255,255,255,0.25)'
  const polyStroke = theme==='light' ? 'rgba(36,0,70,0.7)' : 'rgba(255,255,255,0.7)'
  const point = theme==='light' ? '#240046' : '#ffffff'
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto">
      <g>
        <polygon points={toPath(outer)} fill="none" stroke={grid1} />
        <polygon points={toPath(ring(2/3))} fill="none" stroke={grid2} />
        <polygon points={toPath(ring(1/3))} fill="none" stroke={grid3} />
        {outer.map(([x,y], i)=> (
          <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={ray} />
        ))}
        <polygon points={toPath(pts)} fill={polyFill} stroke={polyStroke} />
        {pts.map(([x,y], i)=> (
          <circle key={i} cx={x} cy={y} r={4} fill={point} />
        ))}
        {labels.length===n && labels.map((label, i)=> {
          let lx = cx + (r + 24) * Math.cos(angles[i])
          let ly = cy + (r + 24) * Math.sin(angles[i])
          if (label === 'Metrics') ly += 12
          let anchor = Math.cos(angles[i]) > 0.1 ? 'end' : Math.cos(angles[i]) < -0.1 ? 'start' : 'middle'
          if (label === 'Discovery' || label === 'Execution') anchor = 'middle'
          const dy = Math.sin(angles[i]) > 0.6 ? -4 : Math.sin(angles[i]) < -0.6 ? 12 : 4
          return (
            <text key={i} x={lx} y={ly} textAnchor={anchor} fontSize="12" fill={lc} dy={dy}>{label}</text>
          )
        })}
      </g>
    </svg>
  )
}

export default function ResultPage() {
  const [params, setParams] = useState({})
  const [mounted, setMounted] = useState(false)
  useEffect(()=>{
    setMounted(true)
    setParams(parseParams())
  }, [])

  const areaScores = useMemo(()=>{
    const result = {}
    Object.entries(sections).forEach(([area, keys])=>{
      const vals = keys.map(k => Number((mounted ? params[k] : 0)||0))
      const sum = vals.reduce((a,b)=> a+b, 0)
      const avg = vals.length ? sum/vals.length : 0
      result[area] = { sum, avg }
    })
    return result
  }, [mounted, params])

  const total = Object.values(areaScores).reduce((a,b)=> a + b.sum, 0)

  const band = total <= 30 ? 'low' : total <= 55 ? 'medium' : 'high'

  const headline = band==='low'
    ? 'Foundation Stage'
    : band==='medium'
      ? 'MVP / Traction Stage'
      : 'Scaling / PMF Stage'

  const body = band==='low'
    ? `You’re still in the early stages of building a solid product foundation. Most risk sits in discovery, metrics, and getting a repeatable GTM motion. A few focused weeks can dramatically increase your chances of real traction.`
    : band==='medium'
      ? `You have some good pieces in place, but there are gaps preventing consistent traction. Tighten ICP and value prop, double down on 1–2 channels, and align execution around a clear North Star Metric.`
      : `You’re operating close to (or already at) product‑market fit. The challenge now is to scale without breaking what works: keep shipping fast, protect quality, and invest in the channels and metrics that truly drive growth.`

  const areaDescriptions = {
    Discovery: 'Quality user conversations reveal real problems and reduce product risk.',
    Metrics: 'Strong product KPIs and a clear North Star guide focused execution.',
    GTM: 'Clear ICP, positioning and repeatable channels drive qualified demand.',
    Execution: 'Aligned teams ship fast, learn, and improve without getting stuck.',
    PMF: 'Users retain, use and recommend — strong pull signals real fit.',
  }

  const AreaIcons = {
    Discovery: MagnifyingGlass,
    Metrics: ChartLineUp,
    GTM: Megaphone,
    Execution: Rocket,
    PMF: Heart,
  }

  const AreaDisplayNames = {
    GTM: 'Go-To-Market (GTM)',
    PMF: 'Product‑Market Fit (PMF)',
  }

  const areaAdvice = {
    low: {
      Discovery: [
        'Discovery signals are weak or inconsistent.',
        'Run 10 interviews to validate pains and JTBD.',
      ],
      Metrics: [
        'North Star and KPIs are unclear.',
        'Define NSM and 3 input metrics; instrument basics.',
      ],
      GTM: [
        'ICP and positioning are not repeatable.',
        'Focus one channel and sharpen value prop.',
      ],
      Execution: [
        'Execution lacks alignment and cadence.',
        'Adopt weekly planning and tight feedback loops.',
      ],
      PMF: [
        'Retention/pull signals are not strong yet.',
        'Refine core use cases and measure activation.',
      ],
    },
    medium: {
      Discovery: [
        'Some insight exists but gaps remain.',
        'Systematize discovery; validate top hypotheses.',
      ],
      Metrics: [
        'NSM exists but not driving decisions.',
        'Tie roadmap to leading indicators.',
      ],
      GTM: [
        'Early traction across few channels.',
        'Double down on best channel; refine messaging.',
      ],
      Execution: [
        'Teams ship but priorities drift.',
        'Set quarterly goals and weekly commits.',
      ],
      PMF: [
        'Early signs of fit, not durable.',
        'Improve onboarding and habit loops.',
      ],
    },
    high: {
      Discovery: [
        'Strong insights feed roadmap.',
        'Keep continuous discovery with guardrails.',
      ],
      Metrics: [
        'Metrics guide clear trade-offs.',
        'Scale experimentation and causal tracking.',
      ],
      GTM: [
        'Repeatable motion delivers qualified demand.',
        'Scale paid/partner plays without losing efficiency.',
      ],
      Execution: [
        'High-velocity, quality releases.',
        'Invest in platform and reliability.',
      ],
      PMF: [
        'Retained users, organic growth.',
        'Protect core experience while scaling.',
      ],
    },
  }

  const leadName = [params.firstName, params.lastName].filter(Boolean).join(' ')

  return (
    <main className="min-h-screen flex flex-col">
      <section className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="w-full max-w-3xl text-center">
          <p className="text-ff-600 text-center">This is your Product Maturity:</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#9d4edd] text-center mb-6">{headline}</h1>

          <div className="mb-8">
            <RadarChart values={[
              (areaScores.Metrics?.sum||0)/15,
              (areaScores.GTM?.sum||0)/15,
              (areaScores.Discovery?.sum||0)/15,
              (areaScores.Execution?.sum||0)/15,
              (areaScores.PMF?.sum||0)/15,
            ]} labels={["Metrics","GTM","Discovery","Execution","PMF"]} size={420} theme="light" />
          </div>
          
          <p className="mt-4 text-gray-700 text-center max-w-[40rem] mx-auto">{body}</p>

          
        </div>
      </section>
      <section className="px-6 py-16 bg-[#4d3a6d]">
        <div className="max-w-[40rem] mx-auto">
          <h2 className="text-white text-2xl font-bold text-center mb-6">Key Areas</h2>
          <div className="grid grid-cols-1 gap-6">
          {Object.entries(areaScores).map(([area, s])=> {
            const pct = Math.round(((s.sum||0) / 15) * 100)
            const Icon = AreaIcons[area]
            return (
              <div key={area} className="bg-white rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#4d3a6d] flex items-center justify-center">
                      <Icon size={28} color="#ddccfc" weight="bold" />
                    </div>
                    <h3 className="text-lg font-semibold text-ff-600">{AreaDisplayNames[area] || area}</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-ff-200 text-white text-sm">{pct}%</span>
                </div>
                {(() => {
                  const adv = (areaAdvice[band] && areaAdvice[band][area]) || [areaDescriptions[area], '']
                  return (
                    <>
                      <p className="mt-3 text-gray-700">{adv[0]}</p>
                      {adv[1] && <p className="mt-1 text-gray-700">{adv[1]}</p>}
                    </>
                  )
                })()}
              </div>
            )
          })}
          </div>
        </div>
      </section>
      <section className="px-6 pt-16 pb-0 text-center">
        <p className="text-[16px] text-ff-50/80 uppercase">TAKE THE NEXT STEP</p>
        <h2 className="text-3xl font-bold mb-4">Let’s turn your score into real traction</h2>
        <a href="https://tidycal.com/filippoferri/product-strategy-call" target="_blank" className="btn btn-primary">Schedule your strategy call</a>
        <p className="mt-4 text-ff-50/80 max-w-[40rem] mx-auto">Leverage practical product strategy, GTM focus and clear prioritisation to turn your assessment results into a concrete 30‑day execution plan.</p>
        <div className="mt-8 max-w-3xl mx-auto">
          <img src="/ipad-schedule.png" alt="Event invite" className="w-full h-auto" />
        </div>
      </section>
    </main>
  )
}