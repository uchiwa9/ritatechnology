'use client';
import Link from 'next/link';import {usePathname} from 'next/navigation';import {useEffect,useState} from 'react';
import {SignInButton,Show,UserButton,useAuth} from '@clerk/nextjs';import {useApi} from '../lib/api';
const N=[['/','Accueil'],['/a-propos','À propos'],['/realisations','Nos réalisations'],['/evenements','Événements'],['/contact','Nous contacter'],['/portfolio','Portfolio'],['/espace','Mon espace']];
export default function Header(){const p=usePathname(),{isSignedIn}=useAuth(),call=useApi(),[adm,setAdm]=useState(false);
useEffect(()=>{if(isSignedIn)call({url:'/api/me'}).then((m:any)=>setAdm(m.isAdmin)).catch(()=>{});else setAdm(false)},[isSignedIn]);
return(<header><div className="wrap"><Link href="/"><img src="/logo.png" alt="Rita Technology"/></Link><nav>{N.map(([h,t])=><Link key={h} href={h} className={p===h?'on':''}>{t}</Link>)}
{adm&&<Link href="/admin" className={p==='/admin'?'on':''}>Administration</Link>}<Show when="signed-out"><SignInButton mode="modal"><button>Connexion</button></SignInButton></Show><Show when="signed-in"><UserButton/></Show></nav></div></header>)}
