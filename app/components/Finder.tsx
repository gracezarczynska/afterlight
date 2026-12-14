import { CalendarDays, ChevronDown, Crosshair, MapPin, Navigation, Search } from 'lucide-react'

const places = ['London, United Kingdom', 'Brighton, United Kingdom', 'New York, United States', 'Sydney, Australia']
type Coords = { lat: number; lng: number }
type Props = { place: string; setPlace: (value: string) => void; date: string; setDate: (value: string) => void; query: string; setQuery: (value: string) => void; coords: Coords; locate: () => void; locating: boolean }

export function Finder({ place, setPlace, date, setDate, query, setQuery, coords, locate, locating }: Props) {
  const shownPlaces = places.filter(p => p.toLowerCase().includes(query.toLowerCase()))
  const mapSrc = `https://www.google.com/maps?q=${coords.lat},${coords.lng}&z=11&output=embed`
  return <section className="finder" id="finder">
    <div className="section-intro"><p className="eyebrow">The little light finder</p><h2>Where are you<br/><em>taking them?</em></h2><p>Set your place and date. We’ll give you the useful bits: when to arrive, when to start shooting and when to stop fussing with the settings.</p></div>
    <div className="finder-panel"><div className="control-label">Your next little adventure</div><div className="control-row"><div className="field"><MapPin size={16}/><div><label>Location</label><div className="place-select"><select value={place} onChange={e=>setPlace(e.target.value)}>{places.map(p=><option key={p}>{p}</option>)}</select><ChevronDown size={16}/></div></div></div><div className="field"><CalendarDays size={16}/><div><label>Date</label><input type="date" value={date} onChange={e=>setDate(e.target.value)}/></div></div><button className="locate" onClick={locate}><Crosshair size={17}/>{locating ? 'Finding you…' : 'Use my location'}</button></div><div className="search-line"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Or search a favourite spot"/>{query && <div className="suggestions">{shownPlaces.map(p=><button key={p} onClick={()=>{setPlace(p);setQuery('')}}>{p}</button>)}</div>}</div></div>
    <a className="results-cta" href="#results"><span>See the light results</span><b>↓</b></a>
    <div className="map-wrap"><iframe title="Your location on Google Maps" src={mapSrc} loading="lazy"/><div className="map-overlay"><span className="map-kicker">Your patch of earth</span><strong>{place}</strong><a href={`https://www.google.com/maps/@${coords.lat},${coords.lng},11z`} target="_blank" rel="noopener noreferrer">Open in Google Maps <Navigation size={13}/></a></div></div>
  </section>
}
