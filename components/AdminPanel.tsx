'use client';
import {useEffect,useState} from 'react';import {useApi,fcfa,fdate} from '../lib/api';
const E0={title:'',description:'',location:'',start:'',end:'',deadline:'',price:'',capacity:''};
export default function AdminPanel(){const call=useApi(),[ev,setEv]=useState<any[]>([]),[f,setF]=useState(E0),[msg,setMsg]=useState('');
const load=()=>call({url:'/api/admin/events'}).then(setEv).catch((e:any)=>setMsg(e.response?.status===403?'Accès réservé à l’administrateur.':'Erreur de chargement'));useEffect(()=>{load()},[]);
const s=(k:string)=>(e:any)=>setF({...f,[k]:e.target.value});
async function add(e:any){e.preventDefault();setMsg('');try{await call({method:'post',url:'/api/admin/events',data:{title:f.title,description:f.description,location:f.location,start_at:new Date(f.start).toISOString(),end_at:new Date(f.end).toISOString(),deadline:new Date(f.deadline).toISOString(),price:Number(f.price||0),capacity:Number(f.capacity||0)}});setF(E0);setMsg('Événement créé.');load()}catch(x:any){setMsg(x.response?.data?.error||'Champs invalides')}}
async function del(id:number){await call({method:'delete',url:`/api/admin/events/${id}`});load()}
const paid=(e:any)=>e.registrations.filter((r:any)=>r.status==='paid').length;
return <><h2>Administration des événements</h2><form className="card" onSubmit={add}><div className="fg"><label>Titre<input value={f.title} onChange={s('title')}/></label><label>Lieu<input value={f.location} onChange={s('location')}/></label>
<label>Début<input type="datetime-local" value={f.start} onChange={s('start')}/></label><label>Fin<input type="datetime-local" value={f.end} onChange={s('end')}/></label><label>Date limite d’inscription<input type="datetime-local" value={f.deadline} onChange={s('deadline')}/></label>
<label>Prix (FCFA, 0 = gratuit)<input type="number" min="0" value={f.price} onChange={s('price')}/></label><label>Places (0 = illimité)<input type="number" min="0" value={f.capacity} onChange={s('capacity')}/></label></div>
<label>Description<textarea rows={3} value={f.description} onChange={s('description')}/></label><button>Ajouter l’événement</button><p className="err">{msg}</p></form>
<div className="grid">{ev.map(e=><div className="card" key={e.id}><span className="tag">{e.price?fcfa(e.price):'Gratuit'}</span><h3>{e.title}</h3><p className="meta">{fdate(e.start_at)} → {fdate(e.end_at)}<br/>Limite : {fdate(e.deadline)}</p><p><b>{paid(e)}</b> participant(s) payé(s){e.capacity?` sur ${e.capacity}`:''}</p>
<table className="tb"><tbody>{e.registrations.map((r:any)=><tr key={r.id}><td>{r.name}<br/><small>{r.email}</small></td><td>{r.status==='paid'?'Payé':'En attente'}</td></tr>)}</tbody></table><button onClick={()=>del(e.id)}>Supprimer</button></div>)}</div></>}
