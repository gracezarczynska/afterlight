'use client'

import { useMemo, useState } from 'react'
import { Menu } from 'lucide-react'
import { Finder } from './components/Finder'
import { Hero } from './components/Hero'
import { TimingSection } from './components/TimingSection'
import { WeatherSection } from './components/WeatherSection'

export default function Home() {
  const [place, setPlace] = useState('London, United Kingdom')
  const [date, setDate] = useState('2026-12-14')
  const [query, setQuery] = useState('')
  const [coords, setCoords] = useState({ lat: 51.5074, lng: -0.1278 })
  const [locating, setLocating] = useState(false)
  const [theme, setTheme] = useState<'golden' | 'blue'>('golden')
  const dayLabel = useMemo(() => new Intl.DateTimeFormat('en-GB', { weekday:'long', month:'long', day:'numeric' }).format(new Date(`${date}T12:00:00`)), [date])
  const locate = () => { if (!navigator.geolocation) return; setLocating(true); navigator.geolocation.getCurrentPosition(p => { setCoords({lat:p.coords.latitude,lng:p.coords.longitude}); setPlace('Your current location'); setLocating(false) }, () => setLocating(false)) }

  return <main className={`theme-${theme}`}>
    <style jsx global>{` :root{--terracotta:#df7657;--peach:#f3b08d;--plum:#292b4a;--blue:#536d9b;--paper:#fbf3f6;--ink:#2d2940;--line:#d9c9d8}.hero{background:radial-gradient(circle at 72% 38%,#ffc18f 0,#ed8b68 17%,#d86c74 35%,#9b70a7 53%,#536d9b 74%,#30375f 100%)}.ticker{background:#292b4a;color:#f4bfd1}.sun{background:#ffd4b0;box-shadow:0 0 85px 28px #ffd8a655}.weather{background:#e3dcef}.timing{background:linear-gradient(135deg,#d9d9ec 0%,#c6cce4 100%)}.golden{background:#d9795e}.muted-card{background:#b96863}.blue{background:#536d9b}.hero-link{border-color:#f5c5d9}.brand-mark,.field svg,.map-overlay a{color:#df7657}.time-card{cursor:pointer;transition:transform .25s,box-shadow .25s}.time-card:hover,.selected-time{transform:translateY(-6px);box-shadow:0 18px 35px #30375f35}.theme-blue{background:#202640;color:#f7f3fb}.theme-blue .nav,.theme-blue footer{background:#242a4a;color:#e8e5f2;border-color:#555f86}.theme-blue .nav a,.theme-blue .brand{color:#f7f3fb}.theme-blue .finder{background:#2d3658;color:#f7f3fb}.theme-blue .weather{background:#39476d;color:#f7f3fb}.theme-blue .timing{background:#4e6089}.theme-blue .weather-strip{background:#303b5d;border-color:#7584aa}.theme-blue .section-intro>p:last-child,.theme-blue .weather>div>p:last-child,.theme-blue .timing-heading p:last-child,.theme-blue .weather-strip small{color:#d5d9ea}.theme-blue .finder-panel,.theme-blue .field{border-color:#8592b5}.theme-blue .field label,.theme-blue .control-label,.theme-blue .weather-label{color:#b9c3dc}.theme-blue .field input,.theme-blue .place-select select,.theme-blue .search-line input{color:#f7f3fb}.theme-blue .locate{background:#f7f3fb;color:#202640;border-color:#f7f3fb}.theme-blue .map-overlay{background:#252b49eF;color:#f7f3fb}.theme-blue .hero{background:radial-gradient(circle at 72% 38%,#f6b2a2 0,#d88ba9 24%,#9b86bd 48%,#6179aa 76%,#30375f)}.theme-blue .ticker{background:#1b2038}.theme-golden{background:#fbf3f6}.theme-golden .nav,.theme-golden footer,.theme-golden .finder{background:#fbf3f6}.theme-golden .timing{background:linear-gradient(135deg,#f4d0c2,#d9d9ec)}`}</style>
    <nav className="nav"><a className="brand" href="#top"><span className="brand-mark">✦</span> afterlight</a><div className="nav-links"><a href="#finder">Find your light</a><a href="#notes">Light notes</a><button className="menu"><Menu size={19}/></button></div></nav>
    <Hero />
    <div className="ticker"><span>WAIT FOR THE LIGHT</span><i>✦</i><span>LET THEM RUN A LITTLE WILD</span><i>✦</i><span>MAKE THE FRAME FEEL LIKE HOME</span><i>✦</i><span>WAIT FOR THE LIGHT</span></div>
    <Finder place={place} setPlace={setPlace} date={date} setDate={setDate} query={query} setQuery={setQuery} coords={coords} locate={locate} locating={locating} />
    <TimingSection dayLabel={dayLabel} place={place} isToday={date === '2026-12-14'} selected={theme} onSelect={setTheme} />
    <WeatherSection place={place} coords={coords} date={date} />
    <footer><span className="brand"><span className="brand-mark">✦</span> afterlight</span><span>For the photographs you almost didn’t take.</span><span>© 2026</span></footer>
  </main>
}
