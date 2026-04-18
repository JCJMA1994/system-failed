import type { Product } from '@/core/entities/Product';
import type { ProductRepository } from '@/core/repositories/ProductRepository';

const PRODUCTS: Product[] = [
  { id: 'p01', sku: 'WEB-001', category: 'web', name: 'Meridian — Landing System', nameHtml: 'Meridian — <em>Landing System</em>', description: 'Landing premium para fundadores con gusto. 14 bloques modulares, tema dark/light, MDX ready.', price: 129, priceSuffix: 'único', visual: 'browser' },
  { id: 'p02', sku: 'WEB-002', category: 'web', name: 'Kiosko Editorial', nameHtml: 'Kiosko <em>Editorial</em>', description: 'Plantilla para publicaciones digitales. Tipografía como religión, RSS, suscripciones integradas.', price: 149, priceSuffix: 'único', visual: 'browser' },
  { id: 'p03', sku: 'WEB-003', category: 'web', name: 'Atlas Dashboard Kit', nameHtml: 'Atlas <em>Dashboard Kit</em>', description: '48 componentes de dashboard. Charts, tablas, formularios. Tema configurable por CSS vars.', price: 199, priceSuffix: 'único', visual: 'code' },
  { id: 'p04', sku: 'WEB-004', category: 'web', name: 'Oratoria Commerce', nameHtml: 'Oratoria <em>Commerce</em>', description: 'Storefront headless sobre Shopify. Cart, checkout, PDP. Listo para enviar en 48h.', price: 249, priceSuffix: 'único', visual: 'browser' },
  { id: 'p05', sku: 'WEB-005', category: 'web', name: 'Codex — Docs Template', nameHtml: 'Codex — <em>Docs Template</em>', description: 'Documentación técnica con cariño: búsqueda, versioning, code playground.', price: 89, priceSuffix: 'único', visual: 'code' },
  { id: 'p06', sku: 'MOB-001', category: 'mobile', name: 'Nido Mobile Starter', nameHtml: 'Nido <em>Mobile Starter</em>', description: 'Bootstrap de React Native con auth, navegación, tema y estado. iOS + Android.', price: 179, priceSuffix: 'único', visual: 'device' },
  { id: 'p07', sku: 'MOB-002', category: 'mobile', name: 'Flutter Foundation', nameHtml: 'Flutter <em>Foundation</em>', description: 'Arquitectura limpia con Riverpod, go_router, Freezed. Tests incluidos.', price: 159, priceSuffix: 'único', visual: 'device' },
  { id: 'p08', sku: 'MOB-003', category: 'mobile', name: 'Pulse — Motion Kit', nameHtml: 'Pulse — <em>Motion Kit</em>', description: '40+ animaciones con Reanimated 3. Drag, spring, layout. Hooks documentados.', price: 119, priceSuffix: 'único', visual: 'device' },
  { id: 'p09', sku: 'MOB-004', category: 'mobile', name: 'Aurora UI Kit RN', nameHtml: 'Aurora <em>UI Kit RN</em>', description: '90 componentes para React Native. Forms, modals, charts, pull-to-refresh.', price: 139, priceSuffix: 'único', visual: 'device' },
  { id: 'p10', sku: 'SRV-001', category: 'service', name: 'Landing en 3 semanas', nameHtml: 'Landing en <em>3 semanas</em>', description: 'Desarrollo end-to-end de una landing premium. Diseño, código, deploy, 30 días de soporte.', price: 2900, priceSuffix: 'proyecto', visual: 'service' },
  { id: 'p11', sku: 'SRV-002', category: 'service', name: 'App MVP — 8 semanas', nameHtml: 'App MVP — <em>8 semanas</em>', description: 'Mobile app o web app completa desde idea a store/prod. Hasta 12 pantallas, backend incluido.', price: 8900, priceSuffix: 'proyecto', visual: 'service' },
  { id: 'p12', sku: 'SRV-003', category: 'service', name: 'Design System completo', nameHtml: 'Design System <em>completo</em>', description: 'Tokens, componentes en Figma + código, documentación, handoff. Para equipos que escalan.', price: 5400, priceSuffix: 'proyecto', visual: 'service' },
];

export class InMemoryProductAdapter implements ProductRepository {
  async getAll(): Promise<Product[]> {
    return PRODUCTS;
  }

  async getById(id: string): Promise<Product | null> {
    return PRODUCTS.find(p => p.id === id) ?? null;
  }

  async getByCategory(category: string): Promise<Product[]> {
    if (category === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === category);
  }
}
