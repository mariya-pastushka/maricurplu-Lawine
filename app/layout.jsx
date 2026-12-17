import "./styles.css";
import {Header,Footer} from "../components/Shell";
export const metadata = {title:{default:"maricurplu Lawine — учебная платформа",template:"%s · maricurplu Lawine"},description:"Курсы математики, информатики и статистики в психологии."};
export default function RootLayout({children}){
  return <html lang="ru"><body><div id="top" className="paper"><a className="skip" href="#main">К содержанию</a><Header/>{children}<Footer/></div></body></html>
}
