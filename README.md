# Dra. Aline Barroso | Excelência Jurídica

Site institucional da **Dra. Aline Barroso (OAB/SP 498.466)**, desenvolvido com React 19, TypeScript, Vite, React Router e CSS Modules seguindo arquitetura modular por features.

## Scripts

```bash
npm install
npm run dev       # Servidor de desenvolvimento (porta 3000)
npm run build     # Typecheck + build de produção
npm run lint      # Verificação ESLint
npm run verify    # Typecheck + lint
npm run preview   # Preview do build de produção
```

## Estrutura

- `src/app/` — Composição da aplicação, provedores, container de DI e rotas (`react-router-dom`)
- `src/features/landing/` — Landing page completa organizada em seções independentes
- `src/features/legal/` — Páginas legais (`/termos`, `/privacidade`)
- `src/shared/` — Tokens de design, estilos globais, hooks e componentes compartilhados
