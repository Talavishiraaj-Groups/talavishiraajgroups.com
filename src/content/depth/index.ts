import type { ServiceDepth } from './types';
import { techDepth } from './services-tech';
import { aiDepth } from './services-ai';
import { productOpsDepth } from './services-product-ops';
import { growthDeliveryDepth } from './services-growth-delivery';

export const serviceDepth: Record<string, ServiceDepth> = { ...techDepth, ...aiDepth, ...productOpsDepth, ...growthDeliveryDepth };
export { sectorDepth } from './sectors';
export { caseDepth } from './cases';
export type * from './types';
