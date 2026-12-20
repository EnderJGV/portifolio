# Portfólio — Ender Guaina

Portfólio pessoal (PT / ES / EN) feito com React 19, Vite e Tailwind CSS v4.

## Comandos

```bash
npm install     # instalar dependências
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run preview # pré-visualizar o build
npm run lint    # lint com oxlint
node scripts/optimize-images.mjs  # gera as fotos WebP de data/ em src/assets/img/
```

## Configuração (.env)

Copie `.env.example` para `.env` e preencha (o `.env` não vai para o git):

| Variável | Para quê |
|---|---|
| `VITE_WEB3FORMS_KEY` | Chave do [Web3Forms](https://web3forms.com): as mensagens do formulário chegam no e-mail cadastrado nela. Vazia = o formulário abre o app de e-mail do visitante. |
| `VITE_CONTACT_EMAIL` | E-mail exibido no site. |
| `VITE_WHATSAPP_NUMBER` | Número do WhatsApp, só dígitos com país e DDD. |

Variáveis `VITE_*` entram no JavaScript publicado (ficam visíveis no site); o `.env` só as tira do código-fonte e do repositório. Na hospedagem (Vercel, Netlify…), cadastre as mesmas variáveis no painel e faça um novo deploy.

## Onde editar

- `src/data/profile.js` — contatos, projetos do GitHub, experiência, formação e tecnologias.
- `src/i18n/{pt,es,en}.js` — todos os textos, um arquivo por idioma (mesmas chaves).
- `src/data/tech.js` — ícones das tecnologias (simple-icons).
- `data/` — fotos originais e currículo (fonte das imagens otimizadas).
- `public/Curriculo_Ender_Guaina.pdf` — currículo baixado pelo botão do hero.
