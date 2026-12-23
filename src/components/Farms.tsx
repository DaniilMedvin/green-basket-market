const farms = [
  { km: 18, name: 'Луговое', what: 'Овощи, зелень и\u00a0клубника. Теплица работает зимой, поле с\u00a0мая по\u00a0октябрь.', img: 'farm-field', alt: 'Молодые ростки на грядках' },
  { km: 32, name: 'Ферма «Рассвет»', what: 'Молоко и\u00a0яйца каждое утро. Коров сорок, у\u00a0всех есть клички.', img: 'farm-cows', alt: 'Коровы на пастбище на закате' },
  { km: 41, name: 'Сыроварня в\u00a0Дубках', what: 'Пять сортов сыра. Самый старый зреет дольше, чем мы\u00a0делали ремонт.', img: 'farm-cheese', alt: 'Сыр с инжиром и орехами' },
  { km: 54, name: 'Сад в\u00a0Заречье', what: 'Яблоки и\u00a0мёд. Пчёлы и\u00a0яблони живут рядом, всем удобно.', img: 'farm-apple', alt: 'Красное яблоко в руке' },
]

export default function Farms() {
  return (
    <section className="wrap farms" id="farms">
      <h2>Самый дальний фермер в&nbsp;часе езды</h2>
      <ol>
        {farms.map((f) => (
          <li key={f.km}>
            <p className="km"><b>{f.km}</b>&nbsp;км</p>
            <div><h3>{f.name}</h3><p>{f.what}</p></div>
            <div className="ph"><img src={`img/${f.img}.webp`} alt={f.alt} loading="lazy" width="1000" height="750" /></div>
          </li>
        ))}
      </ol>
    </section>
  )
}
