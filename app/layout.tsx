import './globals.css';import {ClerkProvider} from '@clerk/nextjs';import {frFR} from '@clerk/localizations';
import Header from '../components/Header';import Footer from '../components/Footer';import ScrollBar from '../components/ScrollBar';
export const metadata={title:'Rita Technology — Les Pionniers du Numérique',description:'Développement logiciel, hébergement, réseaux, consulting et formation à Yaoundé.'};
export default function L({children}:any){return <html lang="fr"><body><ClerkProvider localization={frFR}><ScrollBar/><Header/><main className="wrap">{children}</main><Footer/></ClerkProvider></body></html>}
