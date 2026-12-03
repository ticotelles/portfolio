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
  },
  {
    id: 'projeto-2',
    name: 'Desenvolvimento e melhorias de sistemas web',
    image: {
      src: 'arquivex.jpeg',
      alt: 'Interface da plataforma web da Arquivex',
      width: 1280,
      height: 720,
    },
    description: 'Atuação no desenvolvimento e evolução de aplicações web da Arquivex Tech Solutions, incluindo a criação da landing page institucional, manutenção de sistemas existentes e integração de serviços externos. Desenvolvimento com React e TypeScript, priorizando responsividade, experiência do usuário e organização do código.',
    problem: 'A empresa precisava de uma presença institucional na web e de melhorias contínuas em seu sistema, incluindo ajustes de interface, correção de bugs e integração com serviços externos para ampliar suas funcionalidades.',
    features: [
      'Desenvolvimento de landing page institucional responsiva com React',
      'Correção de bugs e melhorias em aplicações existentes com React e TypeScript',
      'Adaptação e integração de template externo à identidade visual do sistema',
      'Integração com APIs REST utilizando Axios e Fetch API',
      'Integração do sistema com WhatsApp utilizando Baileys',
      'Padronização do código e organização de componentes reutilizáveis',
    ],
    techIds: [
      'react',
      'typescript',
      'javascript',
      'tailwind',
      'mui',
      'nextjs'
    ],
    placeholder: 'Arquivex Tech Solutions',
    isPlaceholder: true,
    demo: {
      label: 'Ver empresa',
      href: 'https://arquivex.com/',
    },
  },
  {
  id: 'projeto-3',
  name: 'Vamoaê - Aplicativo de Carona Solidária',
  image: {
    src: 'carona.png',
    alt: 'Aplicativo Vamoaê - Telas de login e cadastro',
    width: 1280,
    height: 720,
  },
  description: 'Desenvolvimento de um aplicativo de carona solidária para conectar motoristas e passageiros interessados em compartilhar viagens. A proposta busca facilitar a busca por caronas, reduzir custos de deslocamento e incentivar a mobilidade colaborativa, promovendo economia e sustentabilidade.',
  problem: 'Em Porteirinha-MG, é comum a organização de caronas por meio de grupos de mensagens, mas a ausência de uma plataforma específica dificulta encontrar viagens disponíveis, conectar motoristas e passageiros e organizar as informações das viagens.',
  features: [
    'Cadastro e autenticação de usuários',
    'Conexão entre motoristas e passageiros',
    'Busca e visualização de caronas disponíveis',
    'Organização e divulgação de viagens compartilhadas',
    'Interface intuitiva e responsiva',
  ],
  techIds: [
    'react-native',
    'expo',
    'typescript',
    'tailwind',
    'nodejs',
    'express',
    'postgresql',
    'jwt'
  ],
  placeholder: 'Projeto independente',
  isPlaceholder: true,
  demo: {
    label: 'Ver repositório',
    href: 'https://github.com/ticotelles/VamoAe-App_Carona_Solidaria',
  },
},
];
