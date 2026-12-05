import {SITE_URL} from './site';
import {agencyDescription} from './services';
export const organization = {'@type':'Organization','@id':SITE_URL+'/#organization',name:'MARCA WEB',url:SITE_URL,logo:{'@type':'ImageObject',url:SITE_URL+'/brand/marcaweb-logo.webp'},description:agencyDescription,areaServed:{'@type':'Country',name:'Brasil'},contactPoint:[{'@type':'ContactPoint',name:'Marcio Cabral',telephone:'+55-88-99677-7332',contactType:'Atendimento comercial',availableLanguage:'pt-BR'}]};
export const website = {'@type':'WebSite','@id':SITE_URL+'/#website',url:SITE_URL,name:'MARCA WEB',inLanguage:'pt-BR',publisher:{'@id':SITE_URL+'/#organization'}};
