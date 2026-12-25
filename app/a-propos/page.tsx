import {services} from '../../lib/data';import {Reveal} from '../../components/Reveal';
export default function A(){return <><span className="eyebrow">À propos de nous</span><h1 className="ttl">Les Pionniers du Numérique</h1><p>Rita Technology, basée à Yaoundé (Avenue Kennedy), vous accompagne dans votre transformation numérique : conception logicielle, hébergement, réseaux, consulting et formation.</p>
<h2>Nos services</h2><div className="grid">{services.map(([t,d],i)=><Reveal key={t} delay={(i%4)*.06}><div className="card"><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div></>}
