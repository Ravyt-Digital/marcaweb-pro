export const WHATSAPP_NUMBER = '5588996777332';

type ProposalMessage = {
  name: string;
  business?: string;
  contact: string;
  description: string;
  kind?: 'proposta' | 'parceria';
  projectTypeLabel?: string;
  segmentLabel?: string;
  referral?: string;
};

export function proposalWhatsApp(fields: ProposalMessage) {
  const partner = fields.kind === 'parceria';
  const message = [
    partner ? 'Olá, MARCA WEB! Quero conversar sobre uma parceria.' : 'Olá, MARCA WEB! Quero um orçamento.',
    '',
    'Nome: ' + fields.name.trim(),
    ...(fields.business?.trim() ? ['Empresa ou atividade: ' + fields.business.trim()] : []),
    'Contato: ' + fields.contact.trim(),
    ...(!partner && fields.projectTypeLabel ? ['Tipo de projeto: ' + fields.projectTypeLabel] : []),
    ...(fields.segmentLabel ? ['Segmento: ' + fields.segmentLabel] : []),
    '',
    (partner ? 'Sobre a parceria: ' : 'Sobre o projeto: ') + fields.description.trim(),
    ...(fields.referral?.trim() ? ['', 'Código de indicação: ' + fields.referral.trim()] : []),
  ].join('\n');
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}
