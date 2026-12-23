import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

// Set to the maximum of your target column, e.g. df['your_target'].max() in the notebook.
// While it is null, the ring is decorative and no score range is shown.
const SCORE_MAX = null

export default function Results() {
  const data = JSON.parse(sessionStorage.getItem('result') || 'null')
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (!data) return
    let frame, start
    const tick = t => { start ??= t; const p = Math.min((t - start) / 900, 1); setShown(data.score * p); if (p < 1) frame = requestAnimationFrame(tick) }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])
  if (!data) return <div className="card text-center"><p className="mb-4">No result yet.</p><Link className="btn" to="/assessment">Start Assessment</Link></div>
  const i = data.input
  const fill = SCORE_MAX ? Math.min(shown / SCORE_MAX, 1) * 100 : 100
  const chart = [['Social', i.avg_daily_usage_hours], ['Study', i.study_hours], ['Activity', i.physical_activity_hours], ['Sleep', i.sleep_hours_per_night]].map(([name, hours]) => ({ name, hours }))
  const groups = [['Assessment', [['Age', i.age], ['Gender', i.gender], ['Country', i.country], ['Level', i.academic_level]]],
    ['Digital usage', [['Platform', i.most_used_platform], ['Purpose', i.purpose_of_use], ['Daily hours', i.avg_daily_usage_hours], ['Unlocks', i.daily_unlocks]]],
    ['Lifestyle', [['Sleep hours', i.sleep_hours_per_night], ['Activity hours', i.physical_activity_hours], ['Study hours', i.study_hours], ['Stress', i.stress_level]]]]
  return <>
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card grid place-items-center text-center"><h1 className="font-semibold mb-4">Predicted mental health score</h1>
        <div className="size-52 rounded-full grid place-items-center shadow-[0_0_50px_#5b6bff55]" style={{ background: `conic-gradient(#38d9f5, #7c5cff ${fill}%, #ffffff14 0)` }}>
          <div className="size-44 rounded-full bg-[#0a0e24] grid place-items-center text-5xl font-bold">{shown.toFixed(2)}</div></div>
        {SCORE_MAX && <p className="mt-3 text-slate-400">Out of {SCORE_MAX}</p>}</div>
      <div className="card"><h2 className="font-semibold mb-4">Your day in hours</h2>
        <ResponsiveContainer width="100%" height={240}><BarChart data={chart}><XAxis dataKey="name" stroke="#94a3b8" fontSize={12} /><YAxis stroke="#94a3b8" width={28} /><Tooltip cursor={false} contentStyle={{ background: '#0d1230', border: 0 }} /><Bar dataKey="hours" fill="#7c5cff" radius={6} /></BarChart></ResponsiveContainer></div>
    </div>
    <div className="grid md:grid-cols-3 gap-4 mt-4">{groups.map(([t, rows]) => <div key={t} className="card"><h2 className="font-semibold mb-3">{t}</h2>
      {rows.map(([k, val]) => <p key={k} className="flex justify-between gap-3 text-sm py-1"><span className="text-slate-400">{k}</span><span>{val}</span></p>)}</div>)}</div>
    <p className="text-sm text-slate-400 my-5">This is a model estimate for education, not medical advice.</p>
    <div className="flex flex-wrap gap-3"><Link className="btn" to="/insights">See wellbeing tips</Link><Link className="btn ghost" to="/assessment">Take it again</Link></div>
  </>
}
