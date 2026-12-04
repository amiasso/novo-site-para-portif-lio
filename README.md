# Site Institucional — Desenvolvimento Web Profissional

Landing page institucional desenvolvida sob o conceito **Digital Precision**, pronta para personalização e publicação.

## Estrutura do Projeto

- `index.html` — Estrutura HTML5 semântica com todas as 10 seções e modais interativos.
- `assets/css/styles.css` — Sistema visual completo (`Inter`, `JetBrains Mono`, paleta `#2563EB` / `#0F172A` / `#FFFFFF` / `#F8FAFC`).
- `assets/js/config.js` — Arquivo central de personalização (nome, foto, WhatsApp, e-mail, redes sociais, projetos e depoimentos).
- `assets/js/main.js` — Navegação ativa, menu mobile, animações suaves de rolagem e fluxos de orçamento/portfólio.
- `assets/images/` — Recursos visuais integrados ao layout.

## Como Personalizar

1. Abra `assets/js/config.js`.
2. Preencha `developerName`, `developerInitials`, `developerRole`, `copyrightName` e `developerPhoto`.
3. Atualize `whatsappNumber` (DDI + DDD + número, ex.: `5511999999999`), `email`, `instagramUrl` e `linkedinUrl`.
4. No array `projects`, insira o título, descrição, imagem (`image`) e link (`url`) dos seus projetos reais.
5. No array `testimonials`, substitua os espaços reservados pelos depoimentos reais dos seus clientes.

## Como Visualizar Localmente

Você pode abrir `index.html` diretamente no navegador ou iniciar um servidor estático local:

```powershell
python -m http.server 4173
```

Em seguida, acesse `http://localhost:4173`.

