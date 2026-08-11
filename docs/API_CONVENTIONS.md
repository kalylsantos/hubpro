# Convenções de API e integrações

## Respostas

Sucesso: `{ "data": ... }`. Erro: `{ "error": { "code": "CODIGO_ESTAVEL", "message": "Mensagem para o usuário" } }`.

- `400`: conteúdo inválido.
- `401`: autenticação ausente.
- `403`: identidade sem permissão.
- `404`: recurso inexistente.
- `409`: conflito de estado.
- `422`: validação de domínio.
- `500`: falha não prevista, sem expor detalhes internos.

## Mutação

POST cria, PATCH altera parcialmente e GET consulta. Exclusão institucional é representada por status ou `archived_at`. Toda mutação valida campos, verifica permissão no servidor e grava auditoria.

## Integrações

1. Cadastrar em `integrations` antes de desenvolver.
2. Segredos vivem apenas no ambiente, nunca no banco, navegador ou repositório.
3. Chamadas externas passam por serviço no servidor com timeout, tratamento de erro e idempotência.
4. Webhooks verificam assinatura e armazenam o identificador do evento para impedir repetição.
5. Toda integração deve oferecer estado desativado e diagnóstico administrativo.

O assinador Gov.br permanece `PLANNED` até a definição formal do provedor, credenciais, ambiente de homologação e requisitos jurídicos.
