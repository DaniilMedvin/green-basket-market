import { useRef } from 'react'
import Logo from './Logo.tsx'

const links = [
  { href: '#catalog', text: 'Каталог' },
  { href: '#season', text: 'Сезон' },
  { href: '#farms', text: 'Откуда везём' },
  { href: '#visit', text: 'Как пройти' },
]

export default function Header() {
  const menu = useRef<HTMLElement>(null)

  return (
    <>
      <header className="head">
        <a className="logo" href="#top" aria-label="Green Basket Market, в начало"><Logo /><span>Green Basket<br />Market</span></a>
        <nav aria-label="Разделы">{links.map((l) => <a key={l.href} href={l.href}>{l.text}</a>)}</nav>
        <button className="burger" popoverTarget="menu">Разделы</button>
      </header>
      <nav id="menu" ref={menu} popover="auto" aria-label="Меню" onClick={() => menu.current?.hidePopover()}>
        {links.map((l) => <a key={l.href} href={l.href}>{l.text}</a>)}
      </nav>
    </>
  )
}
