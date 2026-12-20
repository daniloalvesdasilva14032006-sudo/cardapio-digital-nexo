import dessertBrownieImg from '../../assets/images/dessert-brownie.webp';
import drinkCraftImg from '../../assets/images/drink-craft.webp';
import heroPizzaImg from '../../assets/images/hero-pizza.webp';
import pizzaMargheritaImg from '../../assets/images/pizza-margherita.webp';
import pizzaPepperoniImg from '../../assets/images/pizza-pepperoni.webp';
import pizzaQuattroImg from '../../assets/images/pizza-quattro.webp';
import type { OptionGroup, StoreConfig } from '../types';

const PIZZA_SIZE_GROUP: OptionGroup = {
  id: 'tamanho-pizza',
  title: 'Tamanho da pizza',
  required: true,
  maxSelect: 1,
  choices: [
    { id: 'grande-8', label: 'Grande (8 fatias · 35 cm)', priceDelta: 0 },
    { id: 'individual-4', label: 'Individual Napolitana (4 fatias)', priceDelta: -18.0 },
  ],
};

const PIZZA_CRUST_GROUP: OptionGroup = {
  id: 'borda-pizza',
  title: 'Borda',
  required: true,
  maxSelect: 1,
  choices: [
    { id: 'borda-tradicional', label: 'Tradicional de fermentação 48h', priceDelta: 0 },
    { id: 'borda-catupiry', label: 'Borda recheada com requeijão cremoso', priceDelta: 10.0 },
    { id: 'borda-cheddar', label: 'Borda recheada com cheddar', priceDelta: 10.0 },
  ],
};

const PIZZA_ADDONS_GROUP: OptionGroup = {
  id: 'adicionais-pizza',
  title: 'Toques extras (opcional)',
  required: false,
  maxSelect: 3,
  choices: [
    { id: 'bufala-extra', label: 'Muçarela de búfala extra', priceDelta: 9.0 },
    { id: 'azeite-trufado', label: 'Finalização com azeite trufado', priceDelta: 7.0 },
    { id: 'rucula-fresca', label: 'Rúcula fresca selecionada', priceDelta: 5.0 },
  ],
};

/**
 * PERFIL DEMO 02 — FORNO NOBILE (PIZZARIA ARTESANAL)
 * Demonstra a flexibilidade white-label do mesmo código para outro ramo gastronômico.
 */
export const fornoNobileStore: StoreConfig = {
  id: 'forno-nobile',
  demoLabel: 'Forno Nobile',
  isDemo: true,
  agencyName: 'NEXO DIGITAL',
  demoBannerText:
    'Segunda demonstração do Cardápio Digital NEXO DIGITAL — mesma base adaptada para pizzaria artesanal.',

  seo: {
    title: 'Forno Nobile — Cardápio Digital de Pizzaria Artesanal',
    description:
      'Pizzas de fermentação natural 48h assadas em forno a lenha. Escolha sabor, tamanho e borda e envie seu pedido direto no WhatsApp.',
    themeColor: '#121613',
  },

  brand: {
    name: 'Forno Nobile',
    categoryTag: 'Pizzaria Artesanal · Forno a Lenha',
    headline: 'Massa de 48 horas, direto do forno para sua mesa.',
    subheadline:
      'Escolha o sabor, personalize tamanho e borda e envie o pedido organizado no WhatsApp sem pagar taxas extras.',
    searchPlaceholder: 'Buscar pizza ou bebida...',
    logo: {
      type: 'monogram',
      markLetter: 'F',
      primaryName: 'Forno',
      accentName: 'Nobile',
      tagline: 'Pizzaria Artesanal',
    },
    heroImage: heroPizzaImg,
    heroObjectPosition: '58% 50%',
  },

  theme: {
    darkBgDeep: '#111512',
    darkBg: '#19201b',
    darkSurface: '#242e27',
    darkScrimRgb: '17, 21, 18',
    pageBg: '#f8f6f1',
    surfaceCard: '#ffffff',
    surfaceSubtle: '#eeebe3',
    accentCta: '#b91c1c',
    accentCtaHover: '#991b1b',
    accentVivid: '#ef4444',
    accentOnLight: '#b91c1c',
    accentRgb: '185, 28, 28',
    accentChipText: '#fca5a5',
  },

  operations: {
    statusLabel: 'Forno aceso (Demonstração)',
    prepTimeLabel: '40–50 min (Ilustrativo)',
    deliveryFee: 8.0,
    minOrderValue: 40.0,
    pickupDiscountNote: 'Retirada no balcão sem taxa de entrega',
    paymentMethods: ['Pix', 'Cartão na entrega', 'Dinheiro'],
  },

  contact: {
    badgeLabel: 'Dados demonstrativos',
    whatsappNumber: '5500933330000',
    phoneDisplay: '(00) 93333-0000',
    addressLine1: 'Av. Forno Modelo, 580',
    addressLine2: 'Centro Exemplo — Cidade / UF',
    hoursLine1: 'Quarta a Domingo: 18h30 às 23h30',
    hoursLine2: 'Delivery próprio e retirada no local',
    configHintFile: 'src/config/stores/fornoNobile.ts',
  },

  categories: [
    {
      id: 'classicas',
      label: 'Pizzas Clássicas',
      subtitle: 'Massa de longa fermentação, molho de tomate pelati e borda leve.',
    },
    {
      id: 'especiais',
      label: 'Pizzas Especiais',
      subtitle: 'Combinações autorais finalizadas na saída do forno.',
    },
    {
      id: 'bebidas',
      label: 'Bebidas',
      subtitle: 'Para acompanhar sua pizza bem gelada.',
    },
    {
      id: 'sobremesas',
      label: 'Sobremesas',
      subtitle: 'Opções doces artesanais para finalizar o pedido.',
    },
  ],

  items: [
    {
      id: 'pizza-margherita-verace',
      categoryId: 'classicas',
      name: 'Margherita Verace',
      description:
        'Molho de tomate pelati italiano, muçarela fior di latte, folhas frescas de manjericão e fio de azeite extravirgem.',
      price: 64.9,
      image: pizzaMargheritaImg,
      imageAlt: 'Pizza napolitana Margherita com borda aerada, molho de tomate, muçarela e manjericão',
      badge: 'Clássica',
      serves: '8 fatias',
      optionGroups: [PIZZA_SIZE_GROUP, PIZZA_CRUST_GROUP, PIZZA_ADDONS_GROUP],
    },
    {
      id: 'pizza-pepperoni-calabresa',
      categoryId: 'especiais',
      name: 'Pepperoni & Calabresa Artesanal',
      description:
        'Base de tomate pelati, muçarela selecionada, fatias crocantes de pepperoni, calabresa curada, orégano e leve toque picante.',
      price: 72.9,
      image: pizzaPepperoniImg,
      imageAlt: 'Pizza artesanal de pepperoni crocante e calabresa sobre pá de madeira',
      badge: 'Mais pedida',
      serves: '8 fatias',
      optionGroups: [PIZZA_SIZE_GROUP, PIZZA_CRUST_GROUP, PIZZA_ADDONS_GROUP],
    },
    {
      id: 'pizza-quattro-formaggi',
      categoryId: 'especiais',
      name: 'Quattro Formaggi da Casa',
      description:
        'Harmonia cremosa de muçarela, gorgonzola suave, parmesão maturado e provolone gratinados na lenha com pimenta-do-reino moída na hora.',
      price: 69.9,
      image: pizzaQuattroImg,
      imageAlt: 'Pizza artesanal de quatro queijos gratinados sobre mesa escura',
      serves: '8 fatias',
      optionGroups: [PIZZA_SIZE_GROUP, PIZZA_CRUST_GROUP, PIZZA_ADDONS_GROUP],
    },
    {
      id: 'soda-italiana-forno',
      categoryId: 'bebidas',
      name: 'Soda Italiana Artesanal',
      description:
        'Limão siciliano com hortelã fresca ou maçã verde bem gelada para harmonizar com a massa.',
      price: 15.9,
      image: drinkCraftImg,
      imageAlt: 'Bebidas artesanais geladas em copos de cristal com gelo e frutas cítricas',
      serves: '400 ml',
    },
    {
      id: 'brownie-forno-nobile',
      categoryId: 'sobremesas',
      name: 'Brownie Cacau & Avelã',
      description:
        'Brownie úmido de chocolate meio amargo com sorvete de baunilha, calda quente e crocantes de avelã.',
      price: 25.9,
      image: dessertBrownieImg,
      imageAlt: 'Brownie de chocolate com sorvete de baunilha e calda',
      serves: 'Individual',
    },
  ],

  footer: {
    legalDisclaimer:
      'Segunda demonstração comercial fictícia da NEXO DIGITAL. Nenhum endereço ou telefone real é utilizado.',
  },
};
