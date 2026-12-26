import {FACEBOOK_URL} from '../lib/data';
const P:any={
 whatsapp:<><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path d="M9 8c0 4 3 7 7 7l1-2-2-1-1 1c-1 0-3-2-3-3l1-1-1-2z"/></>,
 telegram:<path d="M21.5 3.5 2.5 11l5.5 2 2 6.5 3-4 5 3.8z M8 13l9-6"/>,
 facebook:<path d="M14 8h3V4h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8z"/>,
 mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>};
export const Icon=({n}:{n:string})=><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>;
const S=[['whatsapp','WhatsApp','693817049','https://wa.me/237693817049'],['whatsapp','WhatsApp','671150920','https://wa.me/237671150920'],['telegram','Telegram','693817049','https://t.me/+237693817049'],['facebook','Facebook','Rita Technology',FACEBOOK_URL],['mail','E-mail','ritatechnology.tech@gmail.com','mailto:ritatechnology.tech@gmail.com']];
export default function Social(){return <ul className="soc">{S.map(([n,l,r,h])=><li key={h}><a href={h} target={h.startsWith('http')?'_blank':undefined} rel="noopener noreferrer" aria-label={`${l} : ${r}`}><span className="ico"><Icon n={n}/></span><span><b>{l}</b><small>{r}</small></span></a></li>)}</ul>}
