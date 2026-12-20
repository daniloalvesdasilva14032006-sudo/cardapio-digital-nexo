/**
 * CONTRATO WHITE-LABEL DO CARDÁPIO DIGITAL (NEXO DIGITAL)
 * -------------------------------------------------------
 * Um único arquivo por restaurante/hamburgueria/pizzaria controla
 * marca, logotipo, cores, taxas, horários, fotos, categorias e itens.
 */

export type StoreLogoConfig =
  | {
      type: 'monogram';
      markLetter: string;
      primaryName: string;
      accentName: string;
      tagline: string;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      tagline?: string;
    };

export interface StoreThemeConfig {
  darkBgDeep: string;
  darkBg: string;
  darkSurface: string;
  darkScrimRgb: string;
  pageBg: string;
  surfaceCard: string;
  surfaceSubtle: string;
  accentCta: string;
  accentCtaHover: string;
  accentVivid: string;
  accentOnLight: string;
  accentRgb: string;
  accentChipText: string;
}

export interface OptionChoice {
  id: string;
  label: string;
  priceDelta: number;
}

export interface OptionGroup {
  id: string;
  title: string;
  required: boolean;
  maxSelect: number; // 1 = radio (escolha única), >1 = checkboxes (adicionais)
  choices: OptionChoice[];
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  badge?: string;
  serves?: string;
  optionGroups?: OptionGroup[];
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
}

export interface StoreConfig {
  id: string;
  demoLabel: string;
  isDemo: boolean;
  agencyName: string;
  demoBannerText: string;

  seo: {
    title: string;
    description: string;
    themeColor: string;
  };

  brand: {
    name: string;
    categoryTag: string;
    headline: string;
    subheadline: string;
    searchPlaceholder: string;
    logo: StoreLogoConfig;
    heroImage: string;
    heroObjectPosition?: string;
  };

  theme: StoreThemeConfig;

  operations: {
    statusLabel: string;
    prepTimeLabel: string;
    deliveryFee: number;
    minOrderValue: number;
    pickupDiscountNote: string;
    paymentMethods: string[];
  };

  contact: {
    badgeLabel: string;
    whatsappNumber: string;
    phoneDisplay: string;
    addressLine1: string;
    addressLine2: string;
    hoursLine1: string;
    hoursLine2: string;
    configHintFile: string;
  };

  categories: MenuCategory[];
  items: MenuItem[];

  footer: {
    legalDisclaimer: string;
  };
}
