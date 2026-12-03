import { Cloud, Database, Layers, Server } from 'lucide-react';
import type { TechCategory, Technology } from '@/types';

const tech = (
  id: string,
  name: string,
  monogram: string,
  iconPath?: string,
  invert = false,
): Technology => ({ id, name, monogram, iconPath, invert });

const react = tech('react', 'React', 'Re', 'react/react-original.svg');
const nextjs = tech('nextjs', 'Next.js', 'Nx', 'nextjs/nextjs-original.svg', true);
const typescript = tech('typescript', 'TypeScript', 'TS', 'typescript/typescript-original.svg');
const javascript = tech('javascript', 'JavaScript', 'JS', 'javascript/javascript-original.svg');
const html = tech('html', 'HTML', 'H5', 'html5/html5-original.svg');
const css = tech('css', 'CSS', 'C3', 'css3/css3-original.svg');
const tailwind = tech('tailwind', 'Tailwind CSS', 'Tw', 'tailwindcss/tailwindcss-original.svg');
const mui = tech('mui', 'Material UI', 'MUI', 'materialui/materialui-original.svg');

const expo = tech('expo', 'Expo', 'Ex', 'expo/expo-original.svg');
const reactnative = tech('react-native', 'React Native', 'RN', 'react/react-original.svg');

const csharp = tech('csharp', 'C#', 'C#', 'csharp/csharp-original.svg');
const dotnet = tech('dotnet', '.NET', '.N', 'dotnetcore/dotnetcore-original.svg');
const windowsForms = tech('windowsForms', 'Windows Forms', 'WF', 'windows8/windows8-original.svg');
const aspnet = tech('aspnet', 'ASP.NET', 'ASP', 'dotnetcore/dotnetcore-original.svg');
const nodejs = tech('nodejs', 'Node.js', 'No', 'nodejs/nodejs-original.svg');
const express = tech('express', 'Express', 'Ex', 'express/express-original.svg', true);
const efcore = tech('efcore', 'Entity Framework Core', 'EF');
const jwt = tech('jwt', 'JWT', 'JWT');

const postgresql = tech('postgresql', 'PostgreSQL', 'Pg', 'postgresql/postgresql-original.svg');
const mysql = tech('mysql', 'MySQL', 'My', 'mysql/mysql-original.svg');
const mongodb = tech('mongodb', 'MongoDB', 'Mo', 'mongodb/mongodb-original.svg');

const aws = tech('aws', 'AWS', 'AWS');
const docker = tech('docker', 'Docker', 'Dk', 'docker/docker-original.svg');
const git = tech('git', 'Git', 'Gt', 'git/git-original.svg');
const github = tech('github', 'GitHub', 'GH', 'github/github-original.svg', true);
const postman = tech('postman', 'Postman', 'Pm', 'postman/postman-original.svg');
const insomnia = tech('insomnia', 'Insomnia', 'In');
const jest = tech('jest', 'Jest', 'Je', 'jest/jest-plain.svg');
const vitest = tech('vitest', 'Vitest', 'Vt', 'vitest/vitest-original.svg');

export const techCategories: readonly TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    caption: 'Interfaces',
    icon: Layers,
    technologies: [react, nextjs, typescript, javascript, html, css, tailwind, mui],
  },
  {
    id: 'mobile',
    title: 'Desenvolvimento Mobile',
    caption: 'Aplicativos para dispositivos móveis',
    icon: Layers,
    technologies: [reactnative, expo],
  },
  {
    id: 'backend',
    title: 'Backend',
    caption: 'APIs e regras de negócio',
    icon: Server,
    technologies: [csharp, dotnet, aspnet, nodejs, express, efcore, windowsForms, jwt],
  },
  {
    id: 'database',
    title: 'Banco de dados',
    caption: 'Persistência',
    icon: Database,
    technologies: [postgresql, mysql, mongodb],
  },
  {
    id: 'cloud',
    title: 'Cloud e ferramentas',
    caption: 'Infra e qualidade',
    icon: Cloud,
    technologies: [aws, docker, git, github, postman, insomnia, jest, vitest],
  },
];

export const technologyIndex: ReadonlyMap<string, Technology> = new Map(
  techCategories.flatMap((category) => category.technologies).map((item) => [item.id, item]),
);
