export default function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="address">
        <h2>Пять минут от&nbsp;метро, две от&nbsp;почты</h2>
        <dl>
          <div><dt>Адрес</dt><dd>Берёзовая улица, рядом с&nbsp;почтой</dd></div>
          <div><dt>Открыто</dt><dd>каждый день, 8:00–22:00</dd></div>
          <div><dt>Свежий привоз</dt><dd>к&nbsp;семи утра, кроме воскресенья</dd></div>
          <div><dt>Написать</dt><dd><a href="mailto:hello@greenbasket.example">hello@greenbasket.example</a></dd></div>
        </dl>
      </div>
      <svg className="map" viewBox="0 0 900 760" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Схема пути: от метро «Берёзовая» прямо, мимо сквера, затем направо к магазину рядом с почтой">
        <g className="blocks">
          <path d="M-40 -40H190V150H-40ZM250 -40H520V150H250ZM580 -40H960V150H580ZM-40 210H190V420H-40ZM580 210H700V420H580ZM860 210H960V420H860ZM-40 480H190V800H-40ZM250 480H520V800H250ZM580 480H960V800H580Z" />
        </g>
        <path className="park" d="M250 210H520V420H250Z" />
        <g className="trees"><circle cx="300" cy="262" r="24" /><circle cx="362" cy="300" r="32" /><circle cx="440" cy="262" r="28" /><circle cx="478" cy="350" r="24" /><circle cx="312" cy="368" r="28" /></g>
        <path className="route" d="M220 640V450H780V350" />
        <circle className="metro" cx="220" cy="650" r="30" /><text className="m" x="220" y="661">М</text>
        <rect className="post" x="600" y="330" width="80" height="70" /><text x="640" y="312">Почта</text>
        <text x="385" y="402">Сквер</text><text x="385" y="500">Берёзовая улица</text>
        <g className="here"><rect x="708" y="200" width="144" height="130" /><path d="M762 328H798L780 352Z" /><image href="logo.svg" x="718" y="208" width="124" height="110" /></g>
      </svg>
    </section>
  )
}
