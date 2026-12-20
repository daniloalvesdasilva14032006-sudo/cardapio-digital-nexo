# Guia Rápido de Personalização — Cardápio Digital (NEXO DIGITAL)

Adapte este cardápio para qualquer hamburgueria, pizzaria, açaiteria, marmitaria, confeitaria ou restaurante em **5 minutos**, editando apenas 1 arquivo:

1. **Duplique um modelo pronto:** copie `src/config/stores/brasaPrime.ts` (ou `fornoNobile.ts`) para `src/config/stores/<nome-da-loja>.ts`.
2. **Desative o modo demonstrativo:** altere `isDemo: false` para ocultar a barra superior de demonstração e os selos de dados ilustrativos.
3. **Personalize tudo no mesmo arquivo:**
   - **Marca e logotipo:** `brand.name`, `brand.headline`, `brand.logo` (aceita monograma vetorial ou `type: 'image'` com o PNG/SVG da loja).
   - **Paleta de cores:** `theme` (cores escuras, fundo do cardápio e cor de destaque dos botões).
   - **Entrega, horários e WhatsApp:** `operations` (taxa de entrega, tempo médio, formas de pagamento) e `contact.whatsappNumber` (somente dígitos com `55` + DDD).
   - **Fotos e itens do cardápio:** coloque as fotos em `src/assets/images/`, importe no arquivo da loja e preencha `categories` e `items` (com grupos de opções obrigatórias como *Ponto da carne / Tamanho / Borda* e adicionais pagos).
4. **Registre a loja:** adicione o novo arquivo em `src/config/stores/index.ts`.
5. **Publique gratuitamente na Vercel:** defina `VITE_STORE=<id-da-loja>` na Vercel ou altere `DEFAULT_STORE_ID` em `src/config/stores/index.ts`.
