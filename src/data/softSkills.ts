import { Brain, Lightbulb, MessageSquare, Puzzle, Sprout, Users } from 'lucide-react';
import type { SoftSkill } from '@/types';

export const softSkills: readonly SoftSkill[] = [
  {
    id: 'problemas',
    name: 'Resolução de problemas',
    description: 'Investigar até achar a causa, não só o sintoma.',
    icon: Puzzle,
  },
  {
    id: 'equipe',
    name: 'Trabalho em equipe',
    description: 'Código que o próximo colega consegue ler e evoluir.',
    icon: Users,
  },
  {
    id: 'comunicacao',
    name: 'Comunicação',
    description: 'Explicar decisões técnicas de forma clara e direta.',
    icon: MessageSquare,
  },
  {
    id: 'critico',
    name: 'Pensamento crítico',
    description: 'Questionar requisitos e medir antes de otimizar.',
    icon: Brain,
  },
  {
    id: 'adaptabilidade',
    name: 'Adaptabilidade',
    description: 'Transitar entre web, desktop, legado e stacks novas.',
    icon: Lightbulb,
  },
  {
    id: 'aprendizado',
    name: 'Aprendizado contínuo',
    description: 'Hoje: cloud na AWS, Java e Spring.',
    icon: Sprout,
  },
];
