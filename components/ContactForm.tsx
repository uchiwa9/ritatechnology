'use client';
import {useState} from 'react';import {api} from '../lib/api';
export default function ContactForm(){const[f,setF]=useState({name:'',email:'',subject:'',message:''}),[st,setSt]=useState('');
async function send(e:any){e.preventDefault();setSt('Envoi…');try{await api.post('/api/contact',f);setSt('Message envoyé, nous vous répondons rapidement.');setF({name:'',email:'',subject:'',message:''})}catch(x:any){setSt(x.response?.data?.error||'Serveur injoignable')}}
const s=(k:string)=>(e:any)=>setF({...f,[k]:e.target.value});
return <form className="card" onSubmit={send}><h2>Message direct</h2><input placeholder="Nom" value={f.name} onChange={s('name')}/><input type="email" placeholder="Email" value={f.email} onChange={s('email')}/>
<input placeholder="Sujet" value={f.subject} onChange={s('subject')}/><textarea placeholder="Votre message (10 caractères min.)" rows={5} value={f.message} onChange={s('message')}/><button>Envoyer</button><p>{st}</p></form>}
