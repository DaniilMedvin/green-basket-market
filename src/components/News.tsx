import Marquee from './Marquee.tsx'

const news = ['Молоко приехало в 6:40', 'Яблоки мыты дождём', 'Морковь кривая, зато сладкая', 'Сыр режем при вас', 'Пакет бесплатный, если вернёте', 'Мёд дают попробовать']

export default function News() {
  return <div className="news"><Marquee seconds={48}>{news.map((n) => <i key={n}>{n}</i>)}</Marquee></div>
}
