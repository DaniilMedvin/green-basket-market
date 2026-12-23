import Logo from './Logo.tsx'

export default function Footer() {
  return (
    <footer className="foot">
      <Logo />
      <div>
        <p>Возьмите сумку. И&nbsp;список, а&nbsp;то опять забудете яйца.</p>
        <p className="note">Учебный проект: магазин, фермы и&nbsp;цены вымышлены.</p>
      </div>
    </footer>
  )
}
