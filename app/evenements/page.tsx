'use client';
import {useEffect,useState} from 'react';import {Show,SignInButton} from '@clerk/nextjs';import {api,useApi,fcfa,fdate} from '../../lib/api';import {Reveal} from '../../components/Reveal';
export default function Ev(){const call=useApi(),[ev,setEv]=useState<any[]>([]),[msg,setMsg]=useState('');
const load=()=>api.get('/api/events').then(r=>setEv(r.data)).catch(()=>setMsg('Serveur injoignable'));useEffect(()=>{load()},[]);
async function reg(id:number){setMsg('');try{const d=await call({method:'post',url:`/api/events/${id}/register`});if(d.url)location.href=d.url;else{setMsg('Inscription confirmée.');load()}}catch(e:any){setMsg(e.response?.data?.error||'Erreur')}}
return <><h1 className="ttl">Événements</h1><p>Inscrivez-vous et réglez en ligne en FCFA, par Orange Money ou MTN Mobile Money.</p><p className="err">{msg}</p><div className="grid">{ev.map((e,i)=>{const closed=new Date()>new Date(e.deadline),full=e.capacity&&e.participants>=e.capacity;
return <Reveal key={e.id} delay={i*.06}><div className="card"><span className="tag">{e.price?fcfa(e.price):'Gratuit'}</span><h3>{e.title}</h3><p>{e.description}</p>
<p className="meta">Du {fdate(e.start_at)} au {fdate(e.end_at)}<br/>{e.location}<br/>Inscriptions jusqu’au {fdate(e.deadline)}<br/>{e.participants}{e.capacity?` / ${e.capacity}`:''} participants</p>
{closed||full?<button disabled>{full?'Complet':'Inscriptions closes'}</button>:<><Show when="signed-in"><button onClick={()=>reg(e.id)}>S’inscrire</button></Show><Show when="signed-out"><SignInButton mode="modal"><button>Se connecter pour s’inscrire</button></SignInButton></Show></>}</div></Reveal>})}</div>{!ev.length&&<p>Aucun événement pour le moment.</p>}</>}
