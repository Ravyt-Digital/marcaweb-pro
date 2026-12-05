import type {Metadata} from 'next';
import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import {ProposalForm} from '@/components/SalesForms';
import {SITE_URL} from '@/lib/site';

const title = 'Indique a MARCA WEB | Parcerias';
const description = 'Indique arquitetos e engenheiros que precisam de sites e conheça o programa de parcerias da MARCA WEB.';
const url = SITE_URL + '/indique';
export const metadata: Metadata = {title, description, alternates:{canonical:url}, openGraph:{title, description, url, type:'website'}, twitter:{title,description,card:'summary_large_image'}};

export default function ReferralPage() {
  return <><HomeNavigation /><main className="rv-home" id="conteudo">
    <section className="rv-section shell rd-split rd-form-page">
      <div><h1>Indique a <em>MARCA WEB</em></h1><p>Conhece arquitetos ou engenheiros que precisam de um site? Manifeste seu interesse em receber um link de indicação da MARCA WEB.</p>
        <ol className="rd-referral-steps"><li>Você conversa com a MARCA WEB pelo WhatsApp e, se a parceria for aprovada, recebe um link com seu código.</li><li>O escritório ou profissional indicado pode pedir um orçamento pelo link.</li><li>O código de indicação acompanha a mensagem no WhatsApp. A comissão de contratos elegíveis depende do pagamento e das condições acordadas com o parceiro.</li></ol>
        <p>Elegibilidade, comissão, atribuição e pagamento são definidos no acordo da parceria.</p>
      </div>
      <ProposalForm kind="parceria" />
    </section>
  </main><SiteFooter /></>;
}
