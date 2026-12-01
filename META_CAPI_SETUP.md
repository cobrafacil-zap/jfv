# Meta Conversions API (rastreamento de compra)

O pixel do site (`components/landing/PixelJFV.tsx`) só dispara `PageView` e
`InitiateCheckout`. A compra acontece no checkout da **Kiwify**, fora do site —
sem a Conversions API (CAPI) a Meta nunca recebe `Purchase` e as campanhas de
vendas ficam sem sinal de otimização.

O que foi implementado:

- `lib/meta/capi.ts` — envia eventos `Purchase` para o pixel "JFV - Compras",
  com dados do cliente em hash (email, telefone, nome) e `event_id`
  `kiwify_<pedido>` para deduplicação.
- `app/api/webhook/kiwify/route.ts` — recebe o webhook da Kiwify e dispara o
  `Purchase` na hora.
- `lib/meta/compras.ts` + `lib/metricas/kiwify.ts` — rede de segurança: cada
  consulta de vendas no `/metricas` reenvia compras aprovadas que ainda não
  chegaram na Meta (webhook caiu, não configurado etc.).
- `PixelJFV.tsx` anexa `fbp`/`fbc` ao link de checkout, para a compra casar
  com o clique no anúncio.

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `META_PIXEL_ID` | não | Id do pixel (default: `1771901527211335`, "JFV - Compras") |
| `META_CAPI_ACCESS_TOKEN` | sim | Token com permissão de escrita de eventos |
| `META_CAPI_TEST_EVENT_CODE` | não | Código de teste do Gerenciador de Eventos (só dev) |
| `KIWIFY_WEBHOOK_SECRET` | não | Assinatura HMAC dos webhooks da Kiwify |

> **Token recomendado:** gere um token próprio do pixel em
> *Gerenciador de Eventos → Configurações do pixel → Gerar token de acesso*
> (ou use um System User). O token de usuário usado no dia a dia expira e tem
> escopo amplo demais para deixar no servidor.

## Webhook da Kiwify

No painel da Kiwify, cadastre o webhook:

```
https://<dominio>/api/webhook/kiwify
```

Se configurar `KIWIFY_WEBHOOK_SECRET`, a Kiwify passa a enviar o cabeçalho
`x-kiwify-signature` (HMAC-SHA256 do corpo) e o endpoint recusa assinaturas
erradas.

## Como validar

1. Com `META_CAPI_TEST_EVENT_CODE` definido (pega no Gerenciador de Eventos →
   *Testar eventos*), faça uma venda de teste: o evento aparece na aba de
   testes em segundos.
2. Sem o código, confira em *Visão geral dos eventos* se `Purchase` passou a
   ser registrado com `event_source_url`/valores vindos da CAPI.
