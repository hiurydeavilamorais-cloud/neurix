# NEURIX

Base inicial do aplicativo Next.js com cliente Supabase e tela de autenticação.

## Importante
Este projeto ainda não é a plataforma final. Não inclui cobrança Mercado Pago, WhatsApp, agentes de IA ou construtor de sites. As políticas RLS precisam ser revisadas e testadas antes de uso em produção.

## Configuração posterior
As variáveis serão configuradas no painel de hospedagem, não neste repositório:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Publishable key ou anon pública legada)

Nunca use `service_role` ou `secret` no navegador, no GitHub ou em variáveis `NEXT_PUBLIC_`.
