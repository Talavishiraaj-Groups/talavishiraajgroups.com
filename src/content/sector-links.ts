/** The named services used most in each sector, and the blog posts written about it. Sector pages show these;
 * industry posts link back to their sector in the text. Nothing else on the site lists sectors. */
export const sectorLinks: Record<string, { services: string[]; posts?: string[] }> = {
  'supply-chain-logistics': { services: ['api-and-systems-integration', 'data-engineering', 'document-processing-automation', 'machine-learning-and-forecasting', 'operations-dashboards'], posts: ['logistics-software-development-cost'] },
  manufacturing: { services: ['crm-and-erp-implementation', 'iot-and-embedded-development', 'machine-learning-and-forecasting', 'computer-vision', 'hardware-product-development'], posts: ['predictive-maintenance-cost-savings'] },
  healthcare: { services: ['web-application-development', 'mobile-app-development', 'api-and-systems-integration', 'application-security', 'system-rollout-and-migration', 'operations-dashboards'], posts: ['healthcare-software-development-cost'] },
  'financial-services': { services: ['application-security', 'legacy-system-modernization', 'document-processing-automation', 'ai-agent-development', 'governance-and-risk-frameworks'] },
  'iot-connected-devices': { services: ['data-engineering', 'application-security', 'hardware-product-development', 'iot-and-embedded-development', 'machine-learning-and-forecasting'], posts: ['cyber-resilience-act-requirements', 'pcb-design-cost', 'hardware-prototype-cost'] },
  saas: { services: ['web-application-development', 'data-engineering', 'seo-and-aeo', 'crm-and-revenue-operations', 'operations-dashboards'] },
  agritech: { services: ['mobile-app-development', 'computer-vision', 'machine-learning-and-forecasting', 'iot-and-embedded-development'] },
  ecommerce: { services: ['website-development', 'api-and-systems-integration', 'crm-and-erp-implementation', 'ai-chatbot-development', 'seo-and-aeo'] },
  'agetech-care': { services: ['web-application-development', 'mobile-app-development', 'application-security', 'iot-and-embedded-development', 'ai-chatbot-development'] },
  'research-development': { services: ['data-engineering', 'mvp-development', 'hardware-product-development', 'research-and-feasibility-studies', 'process-redesign'] },
  'biotechnology-life-sciences': { services: ['data-engineering', 'machine-learning-and-forecasting', 'document-processing-automation', 'research-and-feasibility-studies'] },
  'electric-vehicles-charging': { services: ['api-and-systems-integration', 'mobile-app-development', 'iot-and-embedded-development', 'data-engineering', 'machine-learning-and-forecasting'] },
  'water-utilities': { services: ['legacy-system-modernization', 'machine-learning-and-forecasting', 'iot-and-embedded-development', 'data-engineering'] },
  'chemical-process-industries': { services: ['machine-learning-and-forecasting', 'data-engineering', 'operations-dashboards', 'governance-and-risk-frameworks'] },
  insurance: { services: ['web-application-development', 'legacy-system-modernization', 'document-processing-automation', 'ai-agent-development', 'governance-and-risk-frameworks'], posts: ['insurance-software-development-cost'] },
  'real-estate-proptech': { services: ['web-application-development', 'mobile-app-development', 'crm-and-erp-implementation', 'operations-dashboards', 'document-processing-automation'] },
  'education-edtech': { services: ['web-application-development', 'mobile-app-development', 'application-security', 'ai-chatbot-development', 'seo-and-aeo'] },
  'construction-infrastructure': { services: ['mobile-app-development', 'crm-and-erp-implementation', 'iot-and-embedded-development', 'operations-dashboards'], posts: ['construction-software-development-cost'] },
  telecommunications: { services: ['api-and-systems-integration', 'legacy-system-modernization', 'ai-agent-development', 'system-rollout-and-migration'] },
};
