export interface CartItem {
  productId: string;
  name: string;
  sku: string;
  price: number;
  qty: number;
  visual: 'browser' | 'device' | 'code' | 'service';
}
