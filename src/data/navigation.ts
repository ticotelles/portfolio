import type { NavItem, SectionId } from '@/types';

export const navItems: readonly NavItem[] = [
  { label: 'Início', target: 'inicio', matches: ['inicio'] },
  { label: 'Sobre', target: 'sobre', matches: ['sobre'] },
  { label: 'Experiência', target: 'experiencia', matches: ['experiencia'] },
  { label: 'Projetos', target: 'projetos', matches: ['projetos'] },
  { label: 'Tecnologias', target: 'tecnologias', matches: ['tecnologias'] },
  { label: 'Certificações', target: 'certificacoes', matches: ['certificacoes', 'skills'] },
  { label: 'Contato', target: 'contato', matches: ['contato'] },
];

export const sectionIds: readonly SectionId[] = [
  'inicio',
  'sobre',
  'experiencia',
  'projetos',
  'tecnologias',
  'certificacoes',
  'skills',
  'contato',
];
