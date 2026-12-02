import type { Project } from '@/types';

/**
 * Os itens abaixo são EXEMPLOS de estrutura (isPlaceholder: true).
 * Substitua por projetos reais: remova `isPlaceholder`, preencha os textos
 * e informe `github`/`demo` apenas quando existirem. Para imagem, coloque o
 * arquivo em /public/projects e preencha `image`.
 */
export const projects: readonly Project[] = [
  {
    id: 'projeto-1',
    name: 'Automação da visualização de NFS-e',
     image: {
    src: 'automacao.png',
    alt: 'Tela do projeto de visualização de NFS-e',
    width: 1280,
    height: 720,
  },
    description: 'Implementação de uma funcionalidade de visualização e consulta do relacionamento entre lançamentos financeiros de contas a receber, melhorarando a rastreabilidade financeira, facilitando a conferências de valores e evitando inconsistências na identificação dos vínculos entre contas a receber e NFS-e',
    problem: 'O cliente precisava seguir um processo com várias etapas dentro do sistema para conseguir visualizar as notas fiscais relacionadas a um lançamento.',
    features: ['Visualização centralizada de lançamentos e NFS-e relacionados',
      'Consulta de múltiplos lançamentos com relacionamentos muitos-para-muitos (N:N) e notas fiscais em um único modal',
      'Exibição e conferência do valor total das notas fiscais',
      'Rastreabilidade entre registros financeiros e notas fiscais',],
    techIds: ['csharp', 'dotnet', 'windowsForms', 'postgresql'],
    placeholder: 'Selecta Sistemas Ltda',
    isPlaceholder: true,
    demo: {
      label: 'Ver projeto',
      href: 'https://arquivex.com/',
    },
  },
  {
    id: 'projeto-2',
    name: 'Nome do projeto',
    description: 'Descreva em uma ou duas frases o que o projeto faz e para quem.',
    problem: 'Qual dor ou necessidade real ele resolve?',
    features: ['Funcionalidade principal', 'Funcionalidade secundária', 'Diferencial técnico'],
    techIds: ['csharp', 'dotnet', 'postgresql'],
    isPlaceholder: true,
  },
];
