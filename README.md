# HubPro

Sistema integrado para gestão de projetos no setor público. O HubPro reúne visão de portfólio, prazos, responsáveis, governança, riscos, documentos, processos SISPRO, preferências de usuário e administração da aplicação.

## Funcionalidades do MVP

- Dashboard executivo com filtros por setor, colaborador e saúde.
- Gráficos de prazo, indicadores financeiros e detalhamento por projeto.
- Espaço modular do projeto com fórum, documentos, mapas e cronograma.
- Gestão de riscos, decisões, benefícios, stakeholders e lições aprendidas.
- Simulação probabilística de prazo e linha de base fixa.
- Vínculos com processos SISPRO.
- Usuários, papéis, permissões, moderação e trilha de auditoria.
- Tema claro/escuro e preferências persistentes por usuário.

## Tecnologias

- React 19 e TypeScript.
- vinext/Vite para aplicação full-stack.
- Cloudflare Workers, D1 e R2.
- Drizzle ORM para schema e migrações.

## Requisitos

- Node.js 22.13 ou superior.
- pnpm.

## Executar localmente

No PowerShell:

```powershell
pnpm install
Copy-Item wrangler.local.example.jsonc wrangler.local.jsonc
pnpm db:local
pnpm db:seed
pnpm db:mock
pnpm dev
```

O endereço local será exibido no terminal. A configuração de desenvolvimento cria um administrador exclusivamente para o ambiente local.

## Verificações

```powershell
pnpm check
pnpm build
```

Quando o modelo de dados for alterado, gere e revise uma nova migração:

```powershell
pnpm db:generate
```

## Organização

- `app/`: páginas, componentes e rotas da API.
- `lib/`: autenticação, autorização, validação e auditoria.
- `db/`: schema, carga inicial e dados fictícios de demonstração.
- `drizzle/`: migrações versionadas do banco.
- `docs/`: padrões de produto, segurança, arquitetura e APIs.
- `.openai/hosting.json`: declarações dos recursos D1 e R2 para Sites.

## Segurança

- Não versionar `.env`, `wrangler.local.jsonc`, bancos locais, caches ou arquivos enviados por usuários.
- Usar apenas dados fictícios nos scripts de demonstração.
- Configurar segredos diretamente no ambiente de hospedagem.
- Revisar `docs/SECURITY_CHECKLIST.md` antes de cada publicação.

## Documentação técnica

Consulte:

- `docs/ARCHITECTURE.md`
- `docs/API_CONVENTIONS.md`
- `docs/PRODUCT_STANDARDS.md`
- `docs/SECURITY_CHECKLIST.md`
