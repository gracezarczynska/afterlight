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
    <style jsx global>{` :root{--terracotta:#df7657;--peach:#f3b08d;--plum:#292b4a;--blue:#536d9b;--paper:#fbf3f6;--ink:#2d2940;--line:#d9c9d8}.hero{background:#c86b68}.ticker{background:#292b4a;color:#f4bfd1}.sun{background:#ffd4b0;box-shadow:none}.weather{background:#e3dcef}.timing{background:#cfd5e8}.golden{background:#d9795e}.muted-card{background:#b96863}.blue{background:#536d9b}.hero-link{border-color:#f5c5d9}.brand-mark,.field svg,.map-overlay a{color:#df7657}.time-card{cursor:pointer;transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .3s}.time-card:hover,.selected-time{transform:translateY(-4px);box-shadow:0 16px 32px #30375f35}.theme-blue{background:#202640;color:#f7f3fb}.theme-blue .nav,.theme-blue footer{background:#242a4a;color:#e8e5f2;border-color:#555f86}.theme-blue .nav a,.theme-blue .brand{color:#f7f3fb}.theme-blue .finder{background:#2d3658;color:#f7f3fb}.theme-blue .weather{background:#39476d;color:#f7f3fb}.theme-blue .timing{background:#4e6089}.theme-blue .weather-strip{background:#303b5d;border-color:#7584aa}.theme-blue .section-intro>p:last-child,.theme-blue .weather>div>p:last-child,.theme-blue .timing-heading p:last-child,.theme-blue .weather-strip small{color:#d5d9ea}.theme-blue .finder-panel,.theme-blue .field{border-color:#8592b5}.theme-blue .field label,.theme-blue .control-label,.theme-blue .weather-label{color:#b9c3dc}.theme-blue .field input,.theme-blue .place-select select,.theme-blue .search-line input{color:#f7f3fb}.theme-blue .locate{background:#f7f3fb;color:#202640;border-color:#f7f3fb}.theme-blue .map-overlay{background:#252b49eF;color:#f7f3fb}.theme-blue .hero{background:#687bb0}.theme-blue .ticker{background:#1b2038}.theme-golden{background:#fbf3f6}.theme-golden .nav,.theme-golden footer,.theme-golden .finder{background:#fbf3f6}.theme-golden .timing{background:#d9d9ec}`}</style>
    <nav className="nav"><a className="brand" href="#top"><span className="brand-mark">✦</span> afterlight</a><div className="nav-links"><a href="#finder">Find your light</a><a href="#notes">Light notes</a><button className="menu"><Menu size={19}/></button></div></nav>
    <Hero />
    <div className="ticker"><span>WAIT FOR THE LIGHT</span><i>✦</i><span>LET THEM RUN A LITTLE WILD</span><i>✦</i><span>MAKE THE FRAME FEEL LIKE HOME</span><i>✦</i><span>WAIT FOR THE LIGHT</span></div>
    <section className="tagline" aria-label="The promise of Afterlight"><p>Plan around the light.<br/>Leave room for the story.</p></section>
    <Finder place={place} setPlace={setPlace} date={date} setDate={setDate} query={query} setQuery={setQuery} coords={coords} locate={locate} locating={locating} />
    <div id="results"><TimingSection dayLabel={dayLabel} place={place} isToday={date === '2026-12-14'} selected={theme} onSelect={setTheme} /></div>
    <WeatherSection place={place} coords={coords} date={date} />
    <section className="photo-story" aria-label="Photographs made in changing light"><div className="photo-story-copy"><p className="eyebrow">The light is the point</p><h2>Notice what changes when the day starts to soften.</h2><p>Use the forecast as a starting point, then make space for the photographs that only happen when you slow down.</p></div><div className="photo-story-grid"><img src="/images/photographer-light.jpg" alt="Photographer making a portrait in warm evening light"/><img src="/images/portrait-blue-hour.jpg" alt="Portrait made in soft blue evening light"/></div></section>
    <footer><span className="brand"><span className="brand-mark">✦</span> afterlight</span><span>For the photographs you almost didn’t take.</span><span>© 2026</span></footer>
  </main>
}
