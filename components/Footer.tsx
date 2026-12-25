import Link from 'next/link';import Social from './Social';
export default function Footer(){return(<footer><div className="wrap fgrid"><div><img src="/logo.png" alt="Rita Technology"/><p>Innover · Développer · Transformer avec le Numérique.<br/>Yaoundé, Avenue Kennedy</p></div>
<div className="flinks"><Link href="/a-propos">À propos</Link><Link href="/realisations">Nos réalisations</Link><Link href="/evenements">Événements</Link><Link href="/contact">Nous contacter</Link><Link href="/portfolio">Portfolio</Link></div><Social/></div>
<div className="copy">© {new Date().getFullYear()} Rita Technology — Les Pionniers du Numérique</div></footer>)}
