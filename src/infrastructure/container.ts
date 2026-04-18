import type { ProductRepository } from '@/core/repositories/ProductRepository';
import { InMemoryProductAdapter } from './adapters/InMemoryProductAdapter';

/**
 * Simple DI container — manual factory pattern.
 * Swap InMemoryProductAdapter for SupabaseProductAdapter
 * or SpringBootProductAdapter here when ready.
 */
export const productRepository: ProductRepository = new InMemoryProductAdapter();
