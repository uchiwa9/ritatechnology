import {clerkMiddleware,createRouteMatcher} from '@clerk/nextjs/server';
const priv=createRouteMatcher(['/espace(.*)','/admin(.*)','/recu(.*)']);
export default clerkMiddleware(async(auth,req)=>{if(priv(req))await auth.protect()});
export const config={matcher:['/((?!_next|.*\\..*).*)','/(api|trpc)(.*)']};
