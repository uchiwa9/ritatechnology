'use client';
import {useParams} from 'next/navigation';import {useEffect,useState} from 'react';import {useApi,fcfa,fdate} from '../../../lib/api';
export default function Recu(){const {id}=useParams(),call=useApi(),[r,setR]=useState<any>(null);
useEffect(()=>{call({url:`/api/receipt/${id}`}).then(setR).catch(()=>{})},[id]);if(!r)return <p>Chargement…</p>;
return <><p className="noprint"><button onClick={()=>window.print()}>Imprimer le reçu</button></p><div className="rec"><div className="rec-h"><img src="/logo.png" alt="Rita Technology"/><div style={{textAlign:'right'}}><b>REÇU DE PAIEMENT</b><br/>Édité le {fdate(new Date().toISOString())}</div></div>
<div style={{padding:'22px 28px'}}><p><b>Client :</b> {r.name}<br/><b>E-mail :</b> {r.email}</p><table><thead><tr><th>Référence</th><th>Désignation</th><th>Date</th><th>Montant</th></tr></thead><tbody>{r.items.map((i:any)=><tr key={i.id}><td>REC-{String(i.id).padStart(5,'0')}</td><td>{i.label}</td><td>{fdate(i.created_at)}</td><td>{fcfa(i.amount)}</td></tr>)}</tbody></table></div>
<div className="rec-t"><span>TOTAL PAYÉ</span><span>{fcfa(r.total)}</span></div><p style={{padding:'14px 28px',fontSize:'.85rem'}}>Rita Technology — Yaoundé, Avenue Kennedy · ritatechnology.tech@gmail.com · WhatsApp 693817049. Merci de votre confiance.</p></div></>}
