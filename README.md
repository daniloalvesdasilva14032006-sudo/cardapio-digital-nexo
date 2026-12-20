# Cardápio Digital White-Label — Produto #02 (NEXO DIGITAL)

Cardápio digital comercial com **personalização de itens (ponto, borda, adicionais e observações)**, **carrinho persistente no navegador** e **envio do pedido pronto direto para o WhatsApp** — sem backend e com **0% de comissão por pedido**.

## Demonstrações Incluídas

1. **Brasa Prime** (padrão — `/`) — Hamburgueria Artesanal & Parrilla (carvão espresso + terracota)
2. **Forno Nobile** (`/?demo=forno-nobile`) — Pizzaria Artesanal (verde-carvão toscano + vermelho pomodoro)

## Como Executar Localmente

```bash
cd cardapio-digital
npm install
npm run dev
```

- **Brasa Prime:** `http://127.0.0.1:5174/`
- **Forno Nobile:** `http://127.0.0.1:5174/?demo=forno-nobile`

## Publicação Gratuita na Vercel

1. Suba a pasta `cardapio-digital/` para um repositório no GitHub (ou selecione `Root Directory: cardapio-digital`).
2. Importe na **Vercel (plano gratuito Hobby)** — o arquivo `vercel.json` já configura Vite, build `npm run build`, saída `dist/` e cache de imagens.
3. Para publicar diferentes restaurantes a partir do mesmo código, defina a variável de ambiente `VITE_STORE=<id-da-loja>` no painel da Vercel.

Consulte [PERSONALIZACAO.md](PERSONALIZACAO.md) para personalizar uma nova loja em poucos minutos.
