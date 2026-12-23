import { Fragment } from 'react'
import Marquee from './Marquee.tsx'

// Каждая «о» в слове превращается в круглый продукт
const rows = [
  { seconds: 46, words: [{ text: 'помидоры', imgs: ['tomato', 'tomato'] }, { text: 'молоко', imgs: ['milk', 'milk', 'milk'] }] },
  { seconds: 58, words: [{ text: 'яблоки', imgs: ['apple'] }, { text: 'морковь', imgs: ['carrot', 'carrot'] }, { text: 'сок', imgs: ['orange-o'] }] },
  { seconds: 50, words: [{ text: 'огурцы', imgs: ['cucumber'] }, { text: 'картошка', imgs: ['potato'] }, { text: 'кочаны', imgs: ['cabbage'] }] },
]

function Word({ text, imgs }: { text: string; imgs: string[] }) {
  return (
    <span className="word">
      {text.split('о').map((part, i) => (
        <Fragment key={i}>{i > 0 && <img src={`img/${imgs[i - 1]}.webp`} alt="" width="640" height="640" />}{part}</Fragment>
      ))}
    </span>
  )
}

export default function Hero({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <section className="hero" id="top">
      <div className="rows">
        {rows.map((row, i) => (
          <Marquee key={row.seconds} seconds={row.seconds} back={i === 1}>
            {row.words.map((w) => <Word key={w.text} {...w} />)}
          </Marquee>
        ))}
        <div className="badge" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <path id="ring" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1 -152 0" fill="none" />
            <text><textPath href="#ring" textLength="470">привезли сегодня утром · ещё в росе · </textPath></text>
          </svg>
          <img src="img/tomato.webp" alt="" width="640" height="640" />
        </div>
      </div>
      <div className="bar">
        <h1>Магазин фермерских продуктов в&nbsp;вашем районе</h1>
        <p className="tag"><b>8:00–22:00</b>каждый день<br />Берёзовая улица, рядом с&nbsp;почтой</p>
        <div className="acts">
          <a className="btn" href="#catalog">Смотреть каталог</a>
          <button className="pause" aria-pressed={paused} onClick={onToggle}>{paused ? 'Запустить движение' : 'Остановить движение'}</button>
        </div>
      </div>
    </section>
  )
}
