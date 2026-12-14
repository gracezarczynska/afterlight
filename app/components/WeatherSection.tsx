import { useEffect, useState } from 'react'
import { Cloud, CloudFog } from 'lucide-react'

type Props = { place: string; coords: { lat: number; lng: number }; date: string }
type Forecast = { weather_code: number; temperature_2m_max: number; temperature_2m_min: number; cloudcover_mean: number }

const weatherName = (code: number) => code >= 45 && code <= 48 ? 'Foggy' : code >= 61 ? 'Rain likely' : code >= 1 && code <= 3 ? 'Partly cloudy' : 'Clear'

export function WeatherSection({ place, coords, date }: Props) {
  const [forecast, setForecast] = useState<Forecast | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  useEffect(() => {
    const controller = new AbortController()
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&daily=weather_code,temperature_2m_max,temperature_2m_min,cloudcover_mean&timezone=auto&start_date=${date}&end_date=${date}`
    setStatus('loading')
    fetch(url, { signal: controller.signal }).then(r => r.ok ? r.json() : Promise.reject()).then(data => { setForecast({ weather_code: data.daily.weather_code[0], temperature_2m_max: data.daily.temperature_2m_max[0], temperature_2m_min: data.daily.temperature_2m_min[0], cloudcover_mean: data.daily.cloudcover_mean[0] }); setStatus('ready') }).catch(error => { if (error.name !== 'AbortError') setStatus('error') })
    return () => controller.abort()
  }, [coords.lat, coords.lng, date])

  const cloudy = forecast ? forecast.cloudcover_mean >= 70 : false
  const todayText = status === 'loading' ? 'Checking the sky…' : status === 'error' ? 'Weather unavailable' : `${weatherName(forecast!.weather_code)} · ${Math.round(forecast!.temperature_2m_max)}°C`
  const advice = status !== 'ready' ? 'We’re checking the latest forecast for this patch of earth.' : cloudy ? 'Cloud will soften contrast and may hide the warm glow. Try close, cosy frames and candid chaos.' : 'There should be some shape in the light. Keep an eye out for backlight, rim light and the moments between poses.'
  return <section className="weather" id="notes"><div><p className="eyebrow">THE SKY’S LITTLE SECRET</p><h2>Read the weather<br/><em>like a photographer.</em></h2><p>Cloud is not a cancellation. Fog is not a failure. It’s just the bit that changes what kind of story the light wants to tell.</p></div><div className="weather-strip"><div className="weather-now"><Cloud size={24}/><div><span className="weather-label">TODAY IN {place.toUpperCase()}</span><strong>{todayText}</strong><small>{advice}</small></div></div><div className="weather-tomorrow"><CloudFog size={24}/><div><span className="weather-label">LIVE FORECAST</span><strong>{status === 'ready' ? `${forecast!.cloudcover_mean}% cloud cover` : status === 'error' ? 'Weather unavailable' : 'Updating…'}</strong><small>{status === 'error' ? 'We could not reach Open-Meteo. The light times above are still available.' : 'Forecast supplied by Open-Meteo for your selected coordinates and date.'}</small></div></div></div></section>
}
