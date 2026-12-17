import {Flake, Icon} from "./Icons";
export const whatsapp="https://wa.me/77064255044";
export const telegram="https://t.me/disanura";
export function Header() {
  return <header className="masthead">
    <a className="contact phone" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp, +7 706 425 50 44"><span className="messenger"><Icon name="whatsapp"/></span><span className="contact-label">+7 706 425 50 44</span></a>
    <a className="brand" href="/" aria-label="maricurplu Lawine, главная"><Flake size={32}/><span>maricurplu <em>Lawine</em></span></a>
    <a className="contact tg" href={telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram, @disanura"><span className="messenger"><Icon name="telegram" size={18}/></span><span className="contact-label">@disanura</span></a>
  </header>
}
export function Footer() {
  return <footer><span>© maricurplu Lawine</span><a href="#top">Наверх <span aria-hidden="true">↑</span></a></footer>
}
