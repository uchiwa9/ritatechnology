export const GH='https://github.com/ritatechnology';
export const services=[
['Conception de solutions logicielles modernes','Des solutions innovantes adaptées à vos besoins.'],
['Hébergement','Vos données en toute sécurité, à tout moment.'],
['Installation et configuration de systèmes d’exploitation','Windows, Linux et bien plus encore.'],
['Cabinet Conseil (Consulting)','Un accompagnement stratégique pour vos projets numériques.'],
['Génie Logiciel','Développons ensemble des logiciels performants et évolutifs.'],
['Formation en développement logiciel','Apprenez aujourd’hui, innovez demain.'],
['Réseaux & Sécurité Informatique','Protégez et connectez votre système.'],
['Transformation Numérique','Boostez votre performance grâce au numérique.']];
const P=[['Rita Shop','E-commerce complet','Next.js, Node, Mobile Money'],['Rita Pay','Passerelle de paiement mobile money','Spring Boot, Kafka'],['Rita School','Gestion scolaire & notes','Django, PostgreSQL'],['Rita Health','Dossiers médicaux & rendez-vous','Laravel, MySQL'],['Rita Track','Suivi de flotte GPS temps réel','FastAPI, WebSocket'],['Rita Learn','Plateforme e-learning','Next.js, Node, Mongo'],['Rita HR','Gestion RH & paie','Spring Boot, Angular'],['Rita Monitor','Supervision Grafana/Prometheus','Grafana, Docker'],['Rita CI/CD','Pipeline Jenkins + ArgoCD','Jenkins, ArgoCD, K8s'],['Rita Infra','Provisionnement Ansible','Ansible, Linux'],['Rita Chat','Messagerie temps réel','Node, Socket.io'],['Rita Booking','Réservation de services','Next.js, Mobile Money'],['Rita Stock','Gestion de stock & facturation','Laravel, Vue'],['Rita Vision','Analyse de données & IA','Python, FastAPI'],['Rita Secure','Audit & durcissement réseau','Python, Linux']];
export const projects=P.map(([n,d,t])=>({n,d,t,url:`${GH}/${n.toLowerCase().replace(/ /g,'-').replace('/','-')}`}));
export const FACEBOOK_URL='https://www.facebook.com/profile.php?id=61596673032938';
