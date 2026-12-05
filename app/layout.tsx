import type {Metadata} from 'next';
import LegalNavigation from '@/components/LegalNavigation';
import UtmCapture from '@/components/UtmCapture';
import StructuredData from '@/components/StructuredData';
import {organization,website} from '@/lib/structured-data';
import {SITE_URL} from '@/lib/site';
import inlineStyles from './marcaweb.css?inline';
import {agencyTitle as title, agencyDescription as description} from '@/lib/services';
export const metadata:Metadata={metadataBase:new URL(SITE_URL),title,description,alternates:{canonical:SITE_URL+'/'},applicationName:'MARCA WEB',openGraph:{type:'website',locale:'pt_BR',url:SITE_URL+'/',siteName:'MARCA WEB',title,description,images:[{url:'/brand/marcaweb-logo.webp',alt:'MARCA WEB'}]},twitter:{card:'summary_large_image',title,description,images:['/brand/marcaweb-logo.webp']},robots:{index:true,follow:true},icons:{icon:'/favicon.webp',shortcut:'/favicon.webp',apple:'/brand/marcaweb-logo.webp'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><head><meta name="theme-color" content="#0d2a3f"/><style dangerouslySetInnerHTML={{__html:inlineStyles}}/></head><body><StructuredData data={{'@context':'https://schema.org','@graph':[organization,website]}}/><a className="skip-link" href="#conteudo">Pular para o conteúdo</a>{children}<LegalNavigation/><UtmCapture/></body></html>;}
