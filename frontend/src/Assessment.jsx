import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { predict } from './api'

const num = (name, label, min, max, int) => ({ name, label, min, max, int, type: 'number' })
const sel = (name, label, options) => ({ name, label, options: options.split(',') })
const steps = [
  ['Personal Information', [num('age', 'Age (years)', 10, 100, true), sel('gender', 'Gender', 'Male,Female'), { name: 'country', label: 'Country', type: 'text' }]],
  ['Digital Behaviour', [sel('most_used_platform', 'Most used platform', 'Facebook,LinkedIn,Instagram,Snapchat,Twitter,YouTube,TikTok,LINE,KakaoTalk,VKontakte,WhatsApp,WeChat'), sel('purpose_of_use', 'Purpose of use', 'Networking,Education,Entertainment,News'), num('avg_daily_usage_hours', 'Daily usage (hours)', 0, 24), num('daily_unlocks', 'Phone unlocks per day', 0, undefined, true)]],
  ['Academic Lifestyle', [sel('academic_level', 'Academic level', 'Undergraduate,Graduate,High School'), num('study_hours', 'Study hours per day', 0, 24)]],
  ['Health and Wellbeing', [num('physical_activity_hours', 'Physical activity (hours per day)', 0, 24), num('sleep_hours_per_night', 'Sleep (hours per night)', 0, 24), sel('stress_level', 'Stress level', 'Low,Medium,High,Very High')]],
]

export default function Assessment() {
  const [step, setStep] = useState(0), [v, setV] = useState({}), [error, setError] = useState(''), [busy, setBusy] = useState(false)
  const go = useNavigate()
  const [title, fields] = steps[step]

  async function submit(e) {
    e.preventDefault(); setError('')
    if (step < steps.length - 1) return setStep(step + 1)
    const input = {}
    steps.flatMap(s => s[1]).forEach(f => input[f.name] = f.type === 'number' ? Number(v[f.name]) : v[f.name].trim())
    setBusy(true)
    try {
      const score = await predict(input)
      const result = { score, input }
      sessionStorage.setItem('result', JSON.stringify(result))
      go('/results')
    } catch (err) { setError(err.message) } finally { setBusy(false) }
  }

  return <><span className="pill">Assessment</span><h1 className="text-3xl md:text-4xl font-bold mb-3">Tell us about your <span className="grad">daily habits</span></h1>
  <p className="text-slate-400 mb-8">Four short sections. This is an educational estimate, not a medical assessment.</p>
  <div className="grid gap-6 md:grid-cols-[240px_1fr] items-start"><aside className="card">
    <p className="text-sm text-slate-400">Step {step + 1} of {steps.length}</p>
    <div className="h-1.5 bg-white/10 rounded my-3"><div className="h-full rounded bg-cyan-300 transition-all" style={{ width: `${(step + 1) * 25}%` }} /></div>
    {steps.map(([t], n) => <p key={t} className={`rounded-lg p-3 text-sm ${n === step ? 'bg-blue-500/15 border border-blue-500/50' : 'text-slate-500'}`}>{n + 1}. {t}</p>)}</aside>
    <form onSubmit={submit} className="card"><h2 className="text-2xl font-bold mb-5">{title}</h2>
    <div key={step} className="grid gap-4 sm:grid-cols-2">{fields.map(f => {
      const props = { className: 'field', required: true, value: v[f.name] ?? '', onChange: e => setV({ ...v, [f.name]: e.target.value }) }
      if (f.name === 'gender') return <fieldset key={f.name} className="text-sm"><legend>Gender</legend><div className="grid grid-cols-2 gap-2">{f.options.map(o =>
        <label key={o} className="field text-center cursor-pointer has-[:checked]:border-blue-500 has-[:checked]:bg-blue-500/20"><input type="radio" name="gender" required value={o} checked={v.gender === o} onChange={props.onChange} className="mr-2" />{o}</label>)}</div></fieldset>
      return <label key={f.name} className="text-sm">{f.label}
        {f.options ? <select {...props}><option value="">Select</option>{f.options.map(o => <option key={o}>{o}</option>)}</select>
          : <input {...props} type={f.type} min={f.min} max={f.max} step={f.int ? 1 : 'any'} pattern={f.type === 'text' ? '.*\\S.*' : undefined} />}
        {f.max !== undefined && <span className="text-xs text-slate-500">From {f.min} to {f.max}</span>}</label>
    })}</div>
    {error && <p role="alert" className="mt-4 text-rose-300">{error}</p>}
    <div className="flex justify-between mt-6">
      <button type="button" className="btn ghost" disabled={!step || busy} onClick={() => { setError(''); setStep(step - 1) }}>Previous</button>
      <button className="btn" disabled={busy}>{busy && <Loader2 className="animate-spin" size={18} />}{busy ? 'Predicting' : step < 3 ? 'Next' : 'Submit Assessment'}</button>
    </div>
  </form></div></>
}
