import Link from 'next/link';import {SignUpButton} from '@clerk/nextjs';import {services} from '../lib/data';import {Reveal,Count} from '../components/Reveal';
export const dynamic='force-dynamic';
export default function Home(){return <>
<section className="hero"><div><span className="eyebrow">Les Pionniers du Numérique</span><h1>Innover, développer, transformer avec le numérique.</h1><p>Votre partenaire de confiance pour un avenir numérique réussi : logiciels sur mesure, infrastructures, sécurité et formation.</p>
<Link className="btn" href="/contact">Démarrer un projet</Link><Link className="btn" href="/evenements">Nos événements</Link></div><img className="float" src="/logo.png" alt="Rita Technology"/></section>
<div className="stats"><div><b><Count to={8}/></b>Services</div><div><b><Count to={15}/></b>Projets phares</div><div><b><Count to={6}/></b>Frameworks maîtrisés</div><div><b><Count to={24}/>/7</b>Accompagnement</div></div>
<Reveal><h2>Nos services</h2><p>Des solutions pensées pour vos besoins.</p></Reveal><div className="grid">{services.slice(0,4).map(([t,d],i)=><Reveal key={t} delay={i*.08}><div className="card"><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
<Reveal><div className="card cta"><h2>Rejoignez Rita Technology</h2><p>Créez votre compte pour réserver des prestations, vous inscrire à nos événements et retrouver vos reçus.</p><SignUpButton mode="modal"><button>Créer un compte</button></SignUpButton><Link className="btn" href="/a-propos">Nos services</Link></div></Reveal></>}
