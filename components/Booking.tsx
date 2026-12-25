'use client';
import {useEffect,useState} from 'react';import {Show,SignInButton} from '@clerk/nextjs';import {api,useApi,fcfa} from '../lib/api';
export default function Booking(){const call=useApi(),[o,setO]=useState<any[]>([]),[id,setId]=useState('consulting'),[msg,setMsg]=useState('');
useEffect(()=>{api.get('/api/offers').then(r=>setO(r.data)).catch(()=>{})},[]);
async function pay(){setMsg('');try{const d=await call({method:'post',url:'/api/checkout',data:{offer:id}});location.href=d.url}catch(e:any){setMsg(e.response?.data?.error||'Serveur injoignable')}}
return <div className="card"><h2>Réserver une prestation</h2><select value={id} onChange={e=>setId(e.target.value)}>{o.map(x=><option key={x.id} value={x.id}>{x.label} — {fcfa(x.price)}</option>)}</select>
<Show when="signed-in"><button onClick={pay}>Payer (Orange Money / MTN MoMo)</button></Show><Show when="signed-out"><SignInButton mode="modal"><button>Se connecter pour payer</button></SignInButton></Show><p className="meta">Paiement sécurisé sur la page de notre prestataire agréé : nous ne voyons jamais votre code secret.</p><p className="err">{msg}</p></div>}
