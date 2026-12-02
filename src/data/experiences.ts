import type { Experience } from '@/types';

/**
 * TODO: preencha `company` e refine `period`/`highlights` com resultados reais
 * (sem números inventados). Adicione novas experiências no início do array.
 */
export const experiences: readonly Experience[] = [
  {
    id: 'fullstack-junior',
    role: 'Desenvolvedor Full Stack Júnior',
    company: 'Selecta Sistemas Ltda',
    period: 'Out/2025 - Abr/2026 - 6 meses - Contrato Temporário PJ',
    summary:
      'Desenvolvimento e manutenção de sistemas web e desktop, do banco de dados à interface, com foco em evoluir sistemas legados com segurança, performance e melhoria na experiência do usuário.',
    highlights: [
      'Automação na exibição de notas fiscais (NFS-e) associadas a lançamentos em C#/.NET.',
      'Otimização e refatoração de consultas SQL em PostgreSQL, reduzindo o tempo de resposta em ~50%.',
      'Implementação de filtros dinâmicos de busca com Windows Forms, C#, React e TypeScript.',
      'Correção de bugs críticos em regras de negócio e entrega contínua de demandas via Jira.',
      'Manutenção e evolução de aplicações utilizando C# (.NET), Windows Forms, Next.js e TypeScript.',
    ],
    techIds: ['csharp', 'dotnet', 'windowsForms', 'react', 'nextjs', 'typescript', 'postgresql'],
  },
  {
    id: 'frontend-arquivex',
    role: 'Desenvolvedor Front End Júnior',
    company: 'Arquivex Tech Solutions',
    period: 'Jan/2025 - Ago/2025 (8 meses)',
    summary:
      'Desenvolvimento de interfaces web responsivas, landing pages otimizadas para SEO e manutenção de sistemas front-end com foco em tipagem estática e integração de APIs.',
    highlights: [
      'Desenvolvimento de landing pages institucionais com React, TypeScript e Tailwind focadas em SEO e responsividade.',
      'Migração e manutenção de sistemas utilizando TypeScript para garantir tipagem estática e reduzir bugs em produção.',
      'Adaptação e integração de templates externos à identidade visual com Material UI (MUI) e Tailwind.',
      'Consumo e integração de APIs REST utilizando Axios e Fetch API para manipulação de dados dinâmicos.',
    ],
    techIds: ['react', 'typescript', 'tailwind', 'mui', 'axios', 'rest-api'],
  },
  {
    id: 'frontend-kegsoftware',
    role: 'Desenvolvedor Front End Júnior',
    company: 'KEGSoftware Consultoria',
    period: 'Out/2024 - Mar/2025 (6 meses)',
    summary:
      'Desenvolvimento de aplicações web modernas a partir de protótipos de alta fidelidade, com foco em arquitetura Mobile First, gerenciamento de cache e qualidade de código.',
    highlights: [
      'Desenvolvimento da plataforma Defendy com Next.js e React aplicando Mobile First e Design Responsivo.',
      'Conversão de protótipos de alta fidelidade do Figma em interfaces alinhadas às boas práticas de UI/UX.',
      'Gerenciamento de estado e cache de dados com React Query para otimizar o consumo de APIs REST.',
      'Implementação de testes unitários com Jest para assegurar qualidade e facilidade de manutenção.',
    ],
    techIds: ['nextjs', 'react', 'react-query', 'axios', 'jest', 'figma'],
  },
];
