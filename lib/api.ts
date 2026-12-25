'use client';
import axios from 'axios';import {useAuth} from '@clerk/nextjs';
export const api=axios.create({baseURL:process.env.NEXT_PUBLIC_API_URL||'http://localhost:4000'});
export const fcfa=(n:number)=>new Intl.NumberFormat('fr-FR').format(n)+' FCFA';
export const fdate=(d:string)=>new Date(d).toLocaleString('fr-FR',{dateStyle:'medium',timeStyle:'short'});
export function useApi(){const {getToken}=useAuth();return async(c:any)=>{const t=await getToken();return (await api({...c,headers:t?{Authorization:`Bearer ${t}`}:{}})).data}}
