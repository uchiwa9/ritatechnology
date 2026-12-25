'use client';
import {motion,useInView,animate} from 'framer-motion';import {useEffect,useRef,useState} from 'react';
export function Reveal({children,delay=0}:any){return <motion.div initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.6,delay}}>{children}</motion.div>}
export function Count({to}:{to:number}){const r=useRef(null),v=useInView(r,{once:true}),[n,setN]=useState(0);
useEffect(()=>{if(v){const c=animate(0,to,{duration:1.6,onUpdate:x=>setN(Math.round(x))});return()=>c.stop()}},[v,to]);return <span ref={r}>{n}</span>}
