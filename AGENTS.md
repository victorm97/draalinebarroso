# Diretrizes de Arquitetura - Dra. Aline Barroso (`draalinebarroso`)

## Stack Tecnológica

- **Core**: React 19, TypeScript (`strict: true`), Vite 6
- **Roteamento**: React Router DOM v7 (`src/app/routes.tsx`)
- **Estilização**: CSS Modules (`NomeComponente.module.css`) com design tokens em `src/shared/assets/styles/tokens.css`
- **Qualidade**: ESLint 9 + `tsc --noEmit`

## Estrutura de Diretórios

```text
src/
  app/              # App.tsx, AppProviders.tsx, routes.tsx, container.ts, main.tsx
  features/
    landing/        # Feature principal da landing page
      domain/       # Entidades e tipos puros (sem imports externos)
      presentation/ # LandingPage, seções (Hero, PracticeAreas, About, Instagram, Faq, Contact, Footer) e dados
      index.ts      # API pública da feature
    legal/          # Rotas institucionais (/termos, /privacidade)
      presentation/
      index.ts
  shared/
    ui/             # Componentes reutilizáveis (FloatingWhatsApp, MaterialIcon, SocialIcons)
    hooks/          # Hooks utilitários (useScrollReveal, useScrollHashNavigation)
    lib/            # Constantes e helpers puros
    assets/styles/  # tokens.css e global.css
```

## Convenções

- Nomes de arquivos, variáveis, funções e tipos em inglês
- Comentários, textos da interface e mensagens de commit em português
- Componentes e tipos em `PascalCase`; hooks com prefixo `use`
- `domain/` nunca importa React ou bibliotecas externas
- `shared/` nunca importa de `features/`
- Features se comunicam apenas pelos respectivos `index.ts`
