export type CategoryId =
  | 'todos'
  | 'audio'
  | 'notebooks'
  | 'smartphones'
  | 'perifericos'
  | 'monitores';

export interface CategoryOption {
  id: CategoryId;
  label: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  colorHex?: string;
  priceDelta: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export type SvgIllustrationType =
  | 'earbuds'
  | 'smartwatch'
  | 'mouse'
  | 'charger';

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, 'todos'>;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  stockStatus: 'Em estoque' | 'Últimas unidades';
  tag?: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl?: string;
  svgType?: SvgIllustrationType;
  variants: ProductVariant[];
  specs: ProductSpec[];
  warrantyMonths: number;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  name: string;
  brand: string;
  categoryLabel: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  svgType?: SvgIllustrationType;
}

export type PaymentMethod = 'pix' | 'credit_card';

export interface CustomerInfo {
  fullName: string;
  email: string;
  cpf: string;
  phone: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  city: string;
  state: string;
}

export interface CreditCardForm {
  number: string;
  holderName: string;
  expiry: string;
  cvv: string;
  installments: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: 'Pagamento Confirmado' | 'Em Separação';
  paymentMethod: PaymentMethod;
  installments?: number;
  installmentValue?: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  customer: CustomerInfo;
  items: CartItem[];
  pixCode?: string;
  cardLastFour?: string;
  cardBrand?: string;
}
