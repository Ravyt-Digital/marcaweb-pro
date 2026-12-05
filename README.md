# MARCA WEB

Site de criação de sites para arquitetura e engenharia em https://marcaweb.pro.

## Desenvolvimento

Use Node.js 22.13 ou superior. Execute npm ci e npm run types:worker. npm run dev abre a prévia local. npm test verifica os cálculos e as mensagens de WhatsApp; npm run typecheck verifica os tipos. npm run check:pages precisa da prévia em execução.

## Cloudflare Workers Builds

Repositório: Ravyt-Digital/marcaweb-pro. Branch de produção: main. Diretório raiz: /. Comando de build: npm run build. Comando de implantação: npx wrangler deploy --config dist/server/wrangler.json. O build gera o Worker em dist/server e os assets em dist/client.

## Contato

Os formulários de orçamento e parceria e o simulador abrem diretamente https://wa.me/5588996777332 com a mensagem preenchida. O visitante revisa e confirma o envio no WhatsApp. Nenhum formulário é enviado a uma API ou banco de dados do site. Não é necessário D1 ou outro serviço de armazenamento.

## Conteúdo

A página inicial apresenta os serviços, os exemplos conceituais Nina Valença e Vértice Norte, o processo, as perguntas frequentes e o simulador em cinco telas. O blog reúne sete artigos. Os exemplos permanecem identificados como conceituais. O site mantém logo, cores e tipografia da MARCA WEB.

A estrutura comercial foi adaptada de Ravyt-Digital/site-ravytdigital, commit a8cb0c6008172a46511689794cd715666d05291a. Os artigos foram recuperados do commit 9cf2203ccfff708b0fe1b43c12e56265d62cf6e3. Rastreamento, contatos institucionais e perfis sociais da marca anterior não são carregados.

## Aplicativo Cloudflare

Worker: `marcaweb-pro`. Conta Cloudflare: Ravyt Digital. URL: https://marcaweb-pro.ravytdigital.workers.dev. O domínio canônico permanece https://marcaweb.pro.


Domínio personalizado: `marcaweb.pro`, declarado em `wrangler.jsonc` para preservar a ligação nos próximos builds.
