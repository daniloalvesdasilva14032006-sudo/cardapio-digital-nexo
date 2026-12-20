import burgerBaconImg from '../../assets/images/burger-bacon.webp';
import burgerTruffleImg from '../../assets/images/burger-truffle.webp';
import dessertBrownieImg from '../../assets/images/dessert-brownie.webp';
import drinkCraftImg from '../../assets/images/drink-craft.webp';
import friesLoadedImg from '../../assets/images/fries-loaded.webp';
import heroBurgerImg from '../../assets/images/hero-burger.webp';
import type { OptionGroup, StoreConfig } from '../types';

const BURGER_DONENESS_GROUP: OptionGroup = {
  id: 'ponto-carne',
  title: 'Ponto da carne',
  required: true,
  maxSelect: 1,
  choices: [
    { id: 'ao-ponto', label: 'Ao ponto (recomendado)', priceDelta: 0 },
    { id: 'bem-passado', label: 'Bem passado', priceDelta: 0 },
    { id: 'mal-passado', label: 'Mal passado', priceDelta: 0 },
  ],
};

const BURGER_ADDONS_GROUP: OptionGroup = {
  id: 'adicionais-burger',
  title: 'Adicionais opcionais',
  required: false,
  maxSelect: 4,
  choices: [
    { id: 'bacon-extra', label: 'Bacon artesanal crocante', priceDelta: 6.0 },
    { id: 'cheddar-extra', label: 'Queijo cheddar cremoso extra', priceDelta: 5.0 },
    { id: 'maionese-casa', label: 'Maionese defumada da casa (pote)', priceDelta: 4.0 },
    { id: 'blend-extra', label: 'Hambúrguer extra 160g na brasa', priceDelta: 12.0 },
  ],
};

const COMBO_DRINK_GROUP: OptionGroup = {
  id: 'bebida-combo',
  title: 'Escolha a bebida do combo',
  required: true,
  maxSelect: 1,
  choices: [
    { id: 'soda-siciliana', label: 'Soda italiana de limão siciliano', priceDelta: 0 },
    { id: 'cola-artesanal', label: 'Refrigerante cola lata 350 ml', priceDelta: 0 },
    { id: 'agua-gas', label: 'Água mineral com gás 500 ml', priceDelta: 0 },
  ],
};

/**
 * PERFIL DEMO 01 — BRASA PRIME (HAMBURGUERIA ARTESANAL)
 * Para personalizar para um cliente real, duplique este arquivo,
 * mude `isDemo: false` e atualize marca, cores, fotos, cardápio e WhatsApp.
 */
export const brasaPrimeStore: StoreConfig = {
  id: 'brasa-prime',
  demoLabel: 'Brasa Prime',
  isDemo: true,
  agencyName: 'NEXO DIGITAL',
  demoBannerText:
    'Cardápio demonstrativo da NEXO DIGITAL — pedidos enviados direto no WhatsApp com 0% de comissão.',

  seo: {
    title: 'Brasa Prime — Cardápio Digital e Delivery Direto no WhatsApp',
    description:
      'Monte seu hambúrguer artesanal, escolha ponto da carne e adicionais e envie o pedido pronto no WhatsApp sem taxas de aplicativo.',
    themeColor: '#14110f',
  },

  brand: {
    name: 'Brasa Prime',
    categoryTag: 'Hamburgueria Artesanal · Pedido Direto',
    headline: 'Hambúrguer na brasa, pedido direto no WhatsApp.',
    subheadline:
      'Escolha seus lanches, personalize o ponto da carne e adicionais e finalize em segundos — sem cadastro e sem taxa de aplicativo.',
    searchPlaceholder: 'Buscar burger ou bebida...',
    logo: {
      type: 'monogram',
      markLetter: 'B',
      primaryName: 'Brasa',
      accentName: 'Prime',
      tagline: 'Burger & Parrilla',
    },
    heroImage: heroBurgerImg,
    heroObjectPosition: '66% 52%',
  },

  theme: {
    darkBgDeep: '#14110f',
    darkBg: '#1c1714',
    darkSurface: '#28211d',
    darkScrimRgb: '20, 17, 15',
    pageBg: '#faf7f2',
    surfaceCard: '#ffffff',
    surfaceSubtle: '#f2ece3',
    accentCta: '#c84b11',
    accentCtaHover: '#a83c0a',
    accentVivid: '#ea580c',
    accentOnLight: '#b5400b',
    accentRgb: '200, 75, 17',
    accentChipText: '#fdba74',
  },

  operations: {
    statusLabel: 'Aberto (Demonstração)',
    prepTimeLabel: '35–45 min (Ilustrativo)',
    deliveryFee: 7.0,
    minOrderValue: 25.0,
    pickupDiscountNote: 'Retirada no balcão sem taxa de entrega',
    paymentMethods: ['Pix', 'Cartão na entrega', 'Dinheiro'],
  },

  contact: {
    badgeLabel: 'Dados demonstrativos',
    whatsappNumber: '5500922220000',
    phoneDisplay: '(00) 92222-0000',
    addressLine1: 'Rua Exemplo Gastronômico, 240',
    addressLine2: 'Bairro Modelo — Cidade / UF',
    hoursLine1: 'Terça a Domingo: 18h às 23h30',
    hoursLine2: 'Entrega própria e retirada no balcão',
    configHintFile: 'src/config/stores/brasaPrime.ts',
  },

  categories: [
    {
      id: 'burgers',
      label: 'Burgers na Brasa',
      subtitle: 'Blend bovino artesanal 160g grelhado no fogo alto e pão brioche selado.',
    },
    {
      id: 'combos',
      label: 'Combos',
      subtitle: 'Burger artesanal acompanhado de fritas rústicas e bebida gelada.',
    },
    {
      id: 'porcoes',
      label: 'Porções',
      subtitle: 'Crocantes, preparadas na hora e ideais para dividir.',
    },
    {
      id: 'bebidas',
      label: 'Bebidas',
      subtitle: 'Sodas artesanais e bebidas bem geladas.',
    },
    {
      id: 'sobremesas',
      label: 'Sobremesas',
      subtitle: 'Fechamento artesanal preparado diariamente na cozinha.',
    },
  ],

  items: [
    {
      id: 'brasa-bacon-duplo',
      categoryId: 'burgers',
      name: 'Brasa Duplo Bacon',
      description:
        'Dois smash burgers de 100g na brasa, cheddar inglês derretido, tiras de bacon defumado, cebola roxa crocante e molho da casa no brioche.',
      price: 38.9,
      image: burgerBaconImg,
      imageAlt: 'Hambúrguer duplo artesanal com cheddar derretido e bacon crocante em pão brioche',
      badge: 'Destaque da casa',
      serves: 'Serve 1 pessoa',
      optionGroups: [BURGER_DONENESS_GROUP, BURGER_ADDONS_GROUP],
    },
    {
      id: 'truffle-cogumelos',
      categoryId: 'burgers',
      name: 'Prime Cogumelos & Gruyère',
      description:
        'Burger 160g suculento, queijo gruyère derretido, cogumelos salteados na manteiga de ervas, crispy de cebola e rúcula fresca.',
      price: 42.9,
      image: burgerTruffleImg,
      imageAlt: 'Hambúrguer gourmet com queijo suíço, cogumelos salteados e cebola crocante',
      badge: 'Especial',
      serves: 'Serve 1 pessoa',
      optionGroups: [BURGER_DONENESS_GROUP, BURGER_ADDONS_GROUP],
    },
    {
      id: 'classico-parrilla',
      categoryId: 'burgers',
      name: 'Clássico da Parrilla',
      description:
        'Burger 160g grelhado no fogo, duplo queijo cheddar, picles artesanal, cebola caramelizada e maionese defumada no brioche tostado.',
      price: 33.9,
      image: heroBurgerImg,
      imageAlt: 'Hambúrguer clássico na brasa com cheddar, picles e cebola caramelizada',
      serves: 'Serve 1 pessoa',
      optionGroups: [BURGER_DONENESS_GROUP, BURGER_ADDONS_GROUP],
    },
    {
      id: 'combo-brasa-individual',
      categoryId: 'combos',
      name: 'Combo Brasa Completo',
      description:
        '1 Brasa Duplo Bacon + porção individual de batatas rústicas temperadas + 1 bebida à sua escolha.',
      price: 54.9,
      image: heroBurgerImg,
      imageAlt: 'Combo de hambúrguer artesanal duplo acompanhado de batatas fritas douradas',
      badge: 'Mais vantajoso',
      serves: 'Burger + Fritas + Bebida',
      optionGroups: [BURGER_DONENESS_GROUP, COMBO_DRINK_GROUP, BURGER_ADDONS_GROUP],
    },
    {
      id: 'fritas-cheddar-bacon',
      categoryId: 'porcoes',
      name: 'Fritas Rústicas Cheddar & Bacon',
      description:
        'Batatas rústicas com casca bem crocantes, cobertura generosa de cheddar cremoso, farofa de bacon defumado, cebolinha e pote de aioli.',
      price: 29.9,
      image: friesLoadedImg,
      imageAlt: 'Batatas fritas rústicas com molho cheddar, bacon crocante e cebolinha em frigideira',
      badge: 'Para dividir',
      serves: 'Serve 2 pessoas',
      optionGroups: [
        {
          id: 'molho-extra-fritas',
          title: 'Molhos extras (opcional)',
          required: false,
          maxSelect: 2,
          choices: [
            { id: 'aioli-defumado', label: 'Aioli defumado extra', priceDelta: 4.0 },
            { id: 'barbecue-casa', label: 'Barbecue artesanal da casa', priceDelta: 4.0 },
          ],
        },
      ],
    },
    {
      id: 'soda-siciliana-rosa',
      categoryId: 'bebidas',
      name: 'Soda Siciliana com Hortelã',
      description:
        'Bebida refrescante preparada na hora com xarope de limão siciliano, toque cítrico de grapefruit, água gaseificada e folhas de hortelã.',
      price: 14.9,
      image: drinkCraftImg,
      imageAlt: 'Copo alto gelado de soda artesanal de limão siciliano com gelo e hortelã',
      serves: '400 ml',
    },
    {
      id: 'cola-gelada',
      categoryId: 'bebidas',
      name: 'Refrigerante Cola com Limão',
      description:
        'Refrigerante cola bem gelado servido em lata 350 ml (opção tradicional ou zero açúcar).',
      price: 8.5,
      image: drinkCraftImg,
      imageAlt: 'Copo de refrigerante cola gelado com cubos de gelo e fatia de limão',
      serves: '350 ml',
      optionGroups: [
        {
          id: 'versao-cola',
          title: 'Versão',
          required: true,
          maxSelect: 1,
          choices: [
            { id: 'tradicional', label: 'Tradicional', priceDelta: 0 },
            { id: 'zero', label: 'Zero açúcar', priceDelta: 0 },
          ],
        },
      ],
    },
    {
      id: 'brownie-gelato',
      categoryId: 'sobremesas',
      name: 'Brownie Quente com Gelato',
      description:
        'Brownie artesanal de chocolate meio amargo servido quentinho com bola de sorvete de baunilha, calda de ganache e avelãs tostadas.',
      price: 24.9,
      image: dessertBrownieImg,
      imageAlt: 'Brownie de chocolate com sorvete de baunilha, calda de chocolate e avelãs',
      badge: 'Artesanal',
      serves: 'Serve 1 a 2 pessoas',
    },
  ],

  footer: {
    legalDisclaimer:
      'Marca e valores fictícios para demonstração comercial. Nenhum pedido é cobrado online.',
  },
};
