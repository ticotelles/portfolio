# Portfólio — Arthur Telles

Portfólio pessoal desenvolvido para apresentar minha trajetória profissional, projetos, formação, certificações e principais competências como Desenvolvedor Full Stack Júnior.

A interface utiliza uma identidade visual tecnológica, com tema escuro, composição orbital, animações sutis e navegação responsiva para proporcionar uma experiência consistente em diferentes dispositivos.

## Visão geral

- Experiência profissional e formação
- Projetos em destaque
- Principais tecnologias e competências
- Certificações e credenciais verificáveis
- Informações de contato e redes profissionais
- Download do currículo
- Navegação por seções e indicador de progresso
- Suporte a movimento reduzido e navegação por teclado

## Tecnologias

- **React 18** — construção da interface
- **TypeScript** — tipagem e segurança no desenvolvimento
- **Vite** — ambiente de desenvolvimento e build
- **Tailwind CSS** — estilização responsiva
- **Framer Motion** — animações e transições
- **Lucide React** — biblioteca de ícones
- **PostCSS** — processamento do CSS

## Destaques da aplicação

- Layout responsivo com suporte para desktop, tablet e dispositivos móveis
- Composição orbital com foto de perfil e tecnologias em destaque
- Animações baseadas em transformações e opacidade
- Organização de conteúdo desacoplada em arquivos de dados
- Componentes reutilizáveis e tipados
- Metadados Open Graph para compartilhamento nas redes sociais
- Estrutura preparada para SEO e publicação estática

## Executando localmente

### Pré-requisitos

- Node.js 18 ou superior
- npm

### Instalação

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

A aplicação ficará disponível no endereço informado pelo Vite, normalmente em `http://localhost:5173`.

### Verificação de tipos

```bash
npm run typecheck
```

### Build de produção

```bash
npm run build
```

### Visualizar o build

```bash
npm run preview
```

## Estrutura do projeto

```text
public/
  curriculo-arthur-telles.pdf
  projects/
src/
  assets/
  components/
    layout/
    sections/
    ui/
  data/
  hooks/
  styles/
  types/
  utils/
```

## Personalização do conteúdo

O conteúdo principal está concentrado na pasta `src/data`, facilitando atualizações sem alterações diretas nos componentes:

| Arquivo | Responsabilidade |
| --- | --- |
| `profile.ts` | Nome, cargo, apresentação e informações de contato |
| `experiences.ts` | Experiência profissional |
| `projects.ts` | Projetos em destaque |
| `credentials.ts` | Formação e certificações |
| `technologies.ts` | Categorias e tecnologias |
| `orbit.ts` | Posicionamento dos ícones na composição orbital |
| `softSkills.ts` | Competências comportamentais |
| `navigation.ts` | Itens do menu de navegação |

## Publicação

Antes da publicação, recomenda-se:

1. Inserir o currículo em `public/curriculo-arthur-telles.pdf`.
2. Conferir as imagens e os textos dos projetos.
3. Atualizar o domínio e a imagem Open Graph em `index.html`.
4. Validar os links de contato, redes sociais e certificações.
5. Executar `npm run build` e publicar a pasta `dist` em um serviço de hospedagem estático.

## Autor

**Arthur Telles**  
Desenvolvedor Full Stack Júnior

- GitHub: [github.com/ticotelles](https://github.com/ticotelles)
- LinkedIn: [linkedin.com/in/arthurticotelles](https://www.linkedin.com/in/arthurticotelles/)
- Localização: Montes Claros, MG — Brasil

## Licença

Este projeto foi desenvolvido como portfólio pessoal. O uso, distribuição ou reprodução de qualquer parte deve ser realizado apenas com autorização do autor.
