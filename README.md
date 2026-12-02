# Portfólio — Arthur Telles

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # typecheck + build de produção
```

## O que editar

Todo o conteúdo fica em `src/data/`:

| Arquivo | Conteúdo |
| --- | --- |
| `profile.ts` | Nome, textos do hero, **e-mail, GitHub, LinkedIn**, caminho do currículo |
| `experiences.ts` | Timeline (preencher **empresa** e período) |
| `projects.ts` | Projetos (os atuais são exemplos com `isPlaceholder: true`) |
| `credentials.ts` | Formação e certificações (adicione `validationUrl`) |
| `technologies.ts` / `orbit.ts` | Stack por categoria e composição orbital |
| `softSkills.ts` | Skills comportamentais |

## Antes de publicar

- Coloque o currículo em `public/curriculo-arthur-telles.pdf`.
- Troque as URLs de `og:image` em `index.html` por URLs absolutas após definir o domínio.
- Os ícones das tecnologias vêm do CDN do Devicon; se algum falhar, aparece um monograma.
