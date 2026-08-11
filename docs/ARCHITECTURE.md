# Arquitetura oficial do HubPro

## Princípios

1. O servidor é a autoridade para identidade, permissões, validação e persistência.
2. D1/SQLite é a fonte de verdade para dados estruturados. Estado React serve apenas à interface.
3. Toda mutação administrativa ou de governança gera um `audit_log`.
4. Registros institucionais são arquivados ou suspensos; não são apagados fisicamente pela interface.
5. Integrações são cadastradas e habilitadas centralmente. Nenhuma tela acessa serviços externos diretamente.

## Camadas

- `app/`: páginas, componentes e rotas HTTP.
- `lib/`: autenticação, autorização, validação, respostas HTTP e auditoria.
- `db/schema.ts`: modelo relacional único.
- `drizzle/`: migrações versionadas e revisáveis.
- `docs/`: decisões e contratos que futuras implementações devem respeitar.

## Autenticação e autorização

Produção usa os cabeçalhos autenticados da plataforma. O e-mail identifica o cadastro institucional e o ID externo é vinculado no primeiro acesso. Em `localhost`, a aplicação cria exclusivamente um administrador local para desenvolvimento.

Papéis: `ADMIN`, `DIRECTOR`, `MANAGER`, `AUDITOR`, `MEMBER` e `OBSERVER`. A interface pode esconder ações, mas toda permissão deve ser repetida na rota do servidor por `requireActor`.

## Contrato de dados

- IDs internos são inteiros e nunca expõem dados sensíveis.
- Valores monetários são inteiros em centavos.
- Datas persistidas usam UTC/ISO; formatação ocorre na interface.
- Status são valores fechados em inglês no banco e traduzidos na apresentação.
- Toda tabela mutável possui `created_at` e `updated_at`.
- Consultas frequentes possuem índices derivados dos filtros reais.

## Identidade, propriedade e preferências

O `UserProvider` mantém a identidade e as preferências disponíveis em toda a árvore da aplicação. A fonte oficial é `user_preferences` no D1; o navegador guarda somente um cache do tema para evitar oscilação visual na abertura.

Todo recurso criado deve possuir um proprietário (`owner_id` ou `author_id`). Rotas de alteração devem comparar esse identificador com o ator autenticado por `requireOwnerOrPermission`; esconder botões na interface nunca substitui essa verificação.

## Processo de mudança

1. Registrar a decisão quando alterar papéis, estados, integrações ou fluxos.
2. Alterar `db/schema.ts` e gerar uma migração; nunca editar banco manualmente.
3. Implementar autorização e validação no servidor antes da interface.
4. Reutilizar tokens visuais e padrões HTTP documentados.
5. Executar `pnpm check`, `pnpm db:generate` quando aplicável e `pnpm build`.
