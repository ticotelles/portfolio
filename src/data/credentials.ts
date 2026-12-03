import type { Credential } from '@/types';

/** Adicione `validationUrl` quando tiver os links de validação das certificações. */
export const credentials: readonly Credential[] = [
  {
    id: 'ifnmg',
    kind: 'education',
    title: 'Sistemas de Informação',
    issuer: 'IFNMG - Instituto Federal do Norte de Minas Gerais',
    period: '2022 — 2026',
    note: 'Previsão de conclusão em dezembro de 2026.',
  },
  {
    id: 'aws-restart',
    kind: 'training',
    title: 'AWS re/Start, Inteligência Artificial e No Code',
    issuer: 'Escola da Nuvem - AWS re/Start',
    validationUrl:'https://cursos.escoladanuvem.org/credential-validation?credentialId=QGV9WYBU1PGQ1'
  },
  {
    id: 'aws-ccp',
    kind: 'certification',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    validationUrl: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/50d9242a978a4f9497804a564b374cc5'
  },
  {
    id: 'nestjs',
    kind: 'certification',
    title: 'NestJS 10 Fundamentos',
    issuer: 'NestJS',
    validationUrl: 'ude.my/UC-4cbbbf75-f13c-4a7e-81ce-e25e68025bb2'
  },
  {
    id: 'docker',
    kind: 'certification',
    title: 'DOCKER Completo do Zero ao Avançado',
    issuer: 'Docker',
    validationUrl: 'https://www.udemy.com/certificate/UC-423ecbbe-d4b7-435e-9f99-5f23dbf5e5f3/'
  },
  {
    id: 'scrum',
    kind: 'certification',
    title: 'Scrum Fundamentals Certified (SFC™)',
    issuer: 'Scrum Study',
    validationUrl: 'https://www.scrumstudy.com/certification/verify?type=SFC&number=988686'
  },
];
