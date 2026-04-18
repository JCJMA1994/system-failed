export interface Product {
  id: string;
  sku: string;
  name: string;
  nameHtml: string;
  description: string;
  price: number;
  priceSuffix: string;
  category: 'web' | 'mobile' | 'service';
  visual: 'browser' | 'device' | 'code' | 'service';
}
