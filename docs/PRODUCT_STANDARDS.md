# Padrões de produto e linguagem visual

## Identidade

O HubPro é institucional, objetivo e sereno. A interface deve priorizar decisão e rastreabilidade, não gamificação. Textos usam português brasileiro, frases curtas e nomes compreensíveis pelo setor público.

## Tokens obrigatórios

- Cor institucional: `--navy: #12213d` e `--blue: #275bd7`.
- Estados: `--green`, `--amber` e `--red`; nunca depender apenas da cor, sempre acompanhar com texto.
- Fundo: `--bg`; superfícies brancas; bordas: `--line`.
- Raio padrão: 8–12 px. Sombras apenas para elevação funcional.
- Tipografia: Geist, com Arial como fallback.
- Os temas claro e escuro usam os mesmos tokens sem criar uma segunda identidade visual.
- Toda nova superfície deve ser verificada em `[data-theme="light"]` e `[data-theme="dark"]`.

## Componentes

- Botão primário: somente para a principal ação da região.
- Modal: criação e decisão curta. Drawer: leitura ou edição extensa.
- Tabelas: administração e comparação. Cards: portfólio e descoberta.
- Toast: confirmação transitória; erros devem permanecer próximos ao contexto.
- Todo controle deve funcionar por teclado, possuir rótulo e manter foco visível.

## Vocabulário

- “Projeto” para iniciativa formal aprovada; “ideia” antes da formalização.
- “Suspender” conta, nunca “excluir usuário”.
- “Solicitar ajustes”, “aprovar” e “rejeitar” são decisões distintas.
- “Saúde” representa prazo, orçamento e riscos; “fase” representa ciclo de vida.

## Regras de evolução

Não adicionar bibliotecas de componentes, novas fontes, paletas paralelas ou padrões de ícones sem decisão registrada. Novas telas devem reutilizar navegação, espaçamento, botões, estados, tabelas e feedback existentes.
