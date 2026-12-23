import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, NavLink, Link } from 'react-router-dom'
import { Brain } from 'lucide-react'
import { Home, Tips, About } from './pages'
import Assessment from './Assessment'
import Results from './Results'
import './index.css'

const links = [['/', 'Home'], ['/assessment', 'Assessment'], ['/insights', 'Insights'], ['/about', 'About']]
const Logo = () => <Link to="/" className="flex gap-3 items-center"><span className="btn !p-2"><Brain size={20} /></span>
  <span><b className="block">MindScope</b><span className="text-[10px] text-slate-400">Mental health prediction system</span></span></Link>
const nav = [...links.slice(0, 2), ['/results', 'Results'], ...links.slice(2)]
const Nav = () => <nav className="flex flex-wrap gap-4 justify-between items-center py-4 border-b border-white/10">
  <Logo /><div className="flex flex-wrap gap-1 text-sm">{nav.map(([to, t]) =>
    <NavLink key={to} to={to} className={({ isActive }) => `px-3 py-1.5 rounded-full ${isActive ? 'bg-blue-500/15 text-blue-400' : 'text-slate-400'}`}>{t}</NavLink>)}</div>
  <Link to="/assessment" className="btn">Start Assessment</Link></nav>
const cols = [['Product', [['Start Assessment', '/assessment'], ['Prediction Results', '/results'], ['Insights', '/insights']]], ['Project', [['About the Project', '/about'], ['Technology', '/about'], ['Methodology', '/about']]], ['Important', [['Wellbeing Tips', '/insights'], ['Home', '/']]]]

createRoot(document.getElementById('root')).render(
  <HashRouter><div className="max-w-6xl mx-auto px-5"><Nav />
    <main className="py-8"><Routes>
      <Route path="/" element={<Home />} /><Route path="/assessment" element={<Assessment />} />
      <Route path="/results" element={<Results />} /><Route path="/insights" element={<Tips />} />
      <Route path="/about" element={<About />} /><Route path="*" element={<Home />} />
    </Routes></main>
    <footer className="border-t border-white/10 mt-16 py-10 text-sm text-slate-400">
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4"><div><Logo /><p className="mt-3">Educational only, not a diagnostic tool.</p></div>
        {cols.map(([h, l]) => <div key={h} className="space-y-3"><b className="text-white">{h}</b>{l.map(([t, to]) => <Link key={t} to={to} className="block">{t}</Link>)}</div>)}</div>
      <p className="mt-8">A student project. It is not medical advice.</p></footer></div></HashRouter>)
