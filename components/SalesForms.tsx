'use client';

import type {FormEvent} from 'react';
import {readReferral} from '@/lib/referral';
import {projectTypes, type ProjectType} from '@/lib/services';
import {findSiteSegment} from '@/lib/site-segments';
import {proposalWhatsApp} from '@/lib/whatsapp';
export function ProposalForm({kind = 'proposta', initialType, segment}: {
  kind?: 'proposta' | 'parceria'; initialType?: ProjectType; segment?: string;
}) {
  const partner = kind === 'parceria';
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? '');
    window.location.assign(proposalWhatsApp({
      name: value('name'), business: value('business'), contact: value('contact'),
      description: value('description'), kind,
      projectTypeLabel: projectTypes.find(type => type.id === value('projectType'))?.label,
      segmentLabel: findSiteSegment(segment)?.label, referral: readReferral(),
    }));
  }

  return <form className="rd-form-box rd-proposal-form" onSubmit={submit}>
    <div className="rd-fields">
      <label>Seu nome<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>{partner ? 'Empresa ou atividade (opcional)' : 'Escritório, empresa ou atividade'}<input name="business" autoComplete="organization" required={!partner} maxLength={140} /></label>
      <label>WhatsApp com DDD ou e-mail<input name="contact" autoComplete="on" required maxLength={160} /></label>
      {!partner && <label>Tipo de projeto
        <select name="projectType" aria-label="Tipo de projeto" defaultValue={initialType ?? ''} required>
          <option value="" disabled>Selecione</option>
          {projectTypes.map(type => <option key={type.id} value={type.id}>{type.label}</option>)}
        </select>
      </label>}
      <label className="rd-wide">{partner ? 'Como você pretende indicar a MARCA WEB?' : 'O que você precisa no seu projeto?'}
        <textarea name="description" required minLength={10} maxLength={1200} rows={4}
          placeholder={partner ? 'Conte sobre sua atividade e seu contato com arquitetos e engenheiros.' :
            'Conte quais serviços, projetos ou obras quer mostrar no site.'} />
      </label>
    </div>
    <label className="rd-privacy-check"><input type="checkbox" name="consent" value="sim" required />
      <span>Quero abrir o WhatsApp com esses dados para conversar com a MARCA WEB. Leia a <a href="#privacidade">Política de Privacidade</a>.</span>
    </label>
    <button className="rv-button" type="submit">{partner ? 'Conversar sobre parceria no WhatsApp' : 'Continuar no WhatsApp'}</button>
    <p className="rd-estimate-note">O WhatsApp abre com a mensagem preenchida. Você revisa e confirma o envio no aplicativo.</p>
    <noscript><p className="rd-estimate-note"><a href="https://wa.me/5588996777332">Conversar diretamente pelo WhatsApp</a>.</p></noscript>
  </form>;
}
