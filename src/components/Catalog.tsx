import { useState } from 'react'
import { flushSync } from 'react-dom'
import { categories, goods, type CategoryId } from '../data/goods.ts'

const tabs = [{ id: null, name: 'Всё' }, ...categories]

export default function Catalog() {
  const [category, setCategory] = useState<CategoryId | null>(null)
  const shown = goods.filter((g) => !category || g.category === category)

  function pick(id: CategoryId | null) {
    // Товары плавно переезжают на новые места там, где браузер это умеет
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(() => flushSync(() => setCategory(id)))
    } else setCategory(id)
  }

  return (
    <section className="wrap catalog" id="catalog">
      <div className="top">
        <h2>Что лежит на&nbsp;полках</h2>
        <p>Сайт показывает, что есть и&nbsp;почём. Купить можно в&nbsp;магазине: корзины и&nbsp;доставки тут нет.</p>
      </div>
      <div className="filter" role="group" aria-label="Категории">
        {tabs.map((t) => (
          <button key={t.name} aria-pressed={t.id === category} onClick={() => pick(t.id)}>
            {t.name} <small>{t.id ? goods.filter((g) => g.category === t.id).length : goods.length}</small>
          </button>
        ))}
      </div>
      <p className="sr" aria-live="polite">Показано товаров: {shown.length}</p>
      <ul className="goods">
        {shown.map((g) => (
          <li key={g.id} style={{ viewTransitionName: `good-${g.id}` }}>
            <div className="ph"><img src={`img/${g.id}.webp`} alt="" loading="lazy" width="640" height="640" /></div>
            <p className="cost"><b>{g.price}&nbsp;₽</b>{g.unit}</p>
            <h3>{g.name}</h3>
            <p>{g.from}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
