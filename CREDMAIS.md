# CredMais Gestão
Aplicação administrativa no projeto TanStack existente. Sem dependências adicionais.
## Ativação
Crie um projeto Supabase exclusivo. Execute database/credmais.sql no SQL Editor. Crie o único usuário administrativo no painel Auth, desative inscrições públicas e insira seu UUID na tabela credmais_state conforme o comentário SQL. Configure VITE_CREDMAIS_URL e VITE_CREDMAIS_KEY no ambiente de build. Nunca use a chave service_role no frontend. Recompile e publique pelo fluxo existente.
## Segurança
Não cadastre dados reais até testar login, acesso anônimo, acesso de outra conta, bucket privado e recuperação de backup. Sessão apenas em memória, novo login ao recarregar. Configure MFA e controles de retenção antes da produção. Nenhuma credencial ou dado real incluído.
## Limitações
MVP com estado JSON por administrador e controle otimista de revisão; não é um livro contábil auditável. Pagamentos parciais acumulados, principal primeiro por parcela; validar com os contratos. Não inclui histórico datado de pagamentos, estornos, baixa de perdas, exportações, edição de cadastros, exclusão de documentos ou relatórios por período. Resultado antes de impostos e perdas. Validar taxas legalmente e cumprir LGPD. Testar build e segurança antes de produção.
