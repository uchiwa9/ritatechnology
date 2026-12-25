'use client';
import Link from 'next/link';import {useEffect,useState} from 'react';import {useApi,fcfa,fdate} from '../../lib/api';import AdminPanel from '../../components/AdminPanel';
export default function Espace(){const call=useApi(),[o,setO]=useState<any[]>([]),[me,setMe]=useState<any>(null);
useEffect(()=>{call({url:'/api/my-orders'}).then(setO).catch(()=>{});call({url:'/api/me'}).then(setMe).catch(()=>{})},[]);
return <><h1 className="ttl">Mon espace</h1>{me&&<p>Connecté : {me.name} ({me.email})</p>}<p><Link className="btn" href="/recu/tout">Imprimer tous mes reçus</Link></p>
<div className="grid">{o.map(x=><div className="card" key={x.id}><h3>{x.label}</h3><p>{fcfa(x.amount)} — <b className={x.status==='paid'?'ok':''}>{x.status==='paid'?'Payé':'En attente'}</b></p><p className="t">{fdate(x.created_at)}</p>{x.status==='paid'&&<Link className="btn" href={`/recu/${x.id}`}>Reçu</Link>}</div>)}</div>
{!o.length&&<p>Aucune réservation pour le moment.</p>}{me?.isAdmin&&<AdminPanel/>}</>}
