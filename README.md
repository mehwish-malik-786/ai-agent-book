# AI/Spec-driven Textbook on Physical AI & Humanoid Robotics

This textbook website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator, following a spec-driven development approach with Spec-Kit Plus.

## Goal
Create an AI/Spec-driven textbook on Physical AI & Humanoid Robotics with:
- Modular chapters structure
- RAG chatbot integration
- Personalization features
- Urdu translation option

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.

## Project Structure

```
docus-web/
├── docs/                    # Textbook chapters and content
│   ├── intro.md            # Introduction page
│   ├── chapter-1/          # Chapter 1 content
│   │   ├── intro-to-physical-ai.md
│   │   └── historical-context.md
│   └── ...                 # More chapters
├── specs/                  # Spec-Kit Plus specifications
│   └── textbook-structure/
│       ├── spec.md         # Project specification
│       ├── plan.md         # Architecture plan
│       └── tasks.md        # Implementation tasks
├── src/
│   ├── components/         # React components
│   │   ├── RAGChatbot/     # RAG chatbot component
│   │   └── PersonalizationPanel/ # Personalization component
│   ├── css/                # Custom styles
│   │   └── custom.css
│   └── pages/              # Additional pages
│       └── demo-page.tsx   # Demo page showing features
├── i18n/                   # Internationalization files
│   └── ur/                 # Urdu language translations
└── static/                 # Static assets
```

## Features

### 1. Modular Chapter Structure
- Chapters organized in the `docs/` directory
- Easy navigation with Docusaurus sidebar

### 2. RAG Chatbot Integration
- Interactive AI assistant for textbook content
- Component located at `src/components/RAGChatbot/`

### 3. Personalization Features
- Learning style preferences
- Language preferences
- Progress tracking
- Component located at `src/components/PersonalizationPanel/`

### 4. Urdu Translation Option
- Full Urdu language support
- Right-to-left layout support
- Located in `i18n/ur/` directory

## Development Process

This project follows a spec-driven development approach using Spec-Kit Plus:

1. **Specification**: Requirements defined in `specs/textbook-structure/spec.md`
2. **Planning**: Architecture decisions in `specs/textbook-structure/plan.md`
3. **Tasking**: Implementation tasks in `specs/textbook-structure/tasks.md`
4. **Implementation**: Code and content development
5. **Testing**: Validation against specifications
