import { useState } from 'react'
import { months, seasonal } from '../data/season.ts'
import { inSeason } from '../utils/inSeason.ts'

export default function Season() {
  const [month, setMonth] = useState(() => new Date().getMonth())
  const ripe = seasonal.filter((s) => inSeason(s, month))

  return (
    <section className="season" id="season">
      <div className="wrap">
        <h2><span key={month}>{months[month]}.</span> Сейчас вкусно вот это</h2>
        <ul className="fruits">
          {seasonal.map((s) => (
            <li key={s.id} className={ripe.includes(s) ? 'ripe' : undefined}>
              <img src={`img/${s.id}.webp`} alt="" loading="lazy" width="640" height="640" />
              <b>{s.name}</b>
              {!ripe.includes(s) && <span className="sr">не сезон</span>}
            </li>
          ))}
        </ul>
        <div className="slider">
          <label htmlFor="month">Подвигайте ползунок: что созреет в&nbsp;другом месяце</label>
          <input id="month" type="range" min="0" max="11" value={month} aria-valuetext={`${months[month]}: ${ripe.map((s) => s.name.toLowerCase()).join(', ')}`} onChange={(e) => setMonth(Number(e.target.value))} />
          <div className="ticks" aria-hidden="true">{months.map((m, i) => <span key={m} className={i === month ? 'on' : undefined}>{m.slice(0, 3).toLowerCase()}</span>)}</div>
        </div>
      </div>
    </section>
  )
}
