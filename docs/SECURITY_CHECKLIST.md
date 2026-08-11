# Checklist de segurança

- [ ] Autorização verificada no servidor em toda rota protegida.
- [ ] Entrada validada com limites de tamanho e listas fechadas.
- [ ] SQL parametrizado; nenhum valor interpolado em consulta.
- [ ] Alterações críticas registradas em auditoria.
- [ ] Suspensão preserva histórico e bloqueia novos acessos.
- [ ] Segredos somente em variáveis de ambiente.
- [ ] Exportações respeitam visibilidade e papel do solicitante.
- [ ] Uploads futuros limitam tipo, tamanho e acesso; bytes ficam em R2.
- [ ] Logs não contêm documentos, CPF, token ou segredo.
- [ ] Dependências e migrações revisadas antes de uma publicação.
