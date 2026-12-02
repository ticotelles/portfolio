import type { Credential } from '@/types';

/** Adicione `validationUrl` quando tiver os links de validação das certificações. */
export const credentials: readonly Credential[] = [
  {
    id: 'ifnmg',
    kind: 'education',
    title: 'Sistemas de Informação',
    issuer: 'IFNMG',
    period: '2022 — 2026',
    note: 'Previsão de conclusão em dezembro de 2026.',
  },
  {
    id: 'aws-restart',
    kind: 'training',
    title: 'AWS re/Start',
    issuer: 'Amazon Web Services',
  },
  {
    id: 'aws-ccp',
    kind: 'certification',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
  },
];
