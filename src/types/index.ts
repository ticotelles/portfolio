import type { LucideIcon } from 'lucide-react';

export type SectionId =
  | 'inicio'
  | 'sobre'
  | 'experiencia'
  | 'projetos'
  | 'tecnologias'
  | 'certificacoes'
  | 'skills'
  | 'contato';

export interface NavItem {
  label: string;
  target: SectionId;
  /** Seções que ativam este item no menu (ex.: Skills pertence a "Certificações"). */
  matches: readonly SectionId[];
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  intro: string;
  availability: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  resumeFileName: string;
}

export type TechCategoryId = 'frontend' | 'backend' | 'database' | 'cloud' | 'mobile';

export interface Technology {
  id: string;
  name: string;
  /** Texto exibido caso o ícone remoto não carregue. */
  monogram: string;
  /** Caminho no repositório Devicon, ex.: "react/react-original.svg". */
  iconPath?: string;
  /** Ícones escuros precisam ser invertidos no tema dark. */
  invert?: boolean;
}

export interface TechCategory {
  id: TechCategoryId;
  title: string;
  caption: string;
  icon: LucideIcon;
  technologies: readonly Technology[];
}

export interface OrbitNode {
  techId: string;
  /** Ângulo inicial em graus (0 = topo). */
  angle: number;
}

export interface OrbitRing {
  /** Raio em % do tamanho do container. */
  radius: number;
  durationSeconds: number;
  clockwise: boolean;
  dashed?: boolean;
  nodes: readonly OrbitNode[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: readonly string[];
  techIds: readonly string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  problem: string;
  features: readonly string[];
  techIds: readonly string[];
  image?: { src: string; alt: string; width: number; height: number };
  github?: ProjectLink;
  demo?: ProjectLink;
  /** Marca o card como exemplo a ser substituído. */
  placeholder?: string;
  isPlaceholder?: boolean;
}

export type CredentialKind = 'education' | 'training' | 'certification';

export interface Credential {
  id: string;
  kind: CredentialKind;
  title: string;
  issuer: string;
  period?: string;
  note?: string;
  validationUrl?: string;
}

export interface SoftSkill {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
}
