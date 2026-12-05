import type {Metadata} from 'next';
export const metadata:Metadata={title:'Página não encontrada | MARCA WEB',robots:{index:false,follow:true}};
export default function NotFound(){return <main id="conteudo" className="not-found-page"><div className="shell"><p>Erro 404</p><h1>Este endereço não está disponível.</h1><p>Conheça o serviço de criação de sites da MARCA WEB para arquitetos e engenheiros.</p><a className="dg-button" href="/">Ir para a página principal</a></div></main>;}
