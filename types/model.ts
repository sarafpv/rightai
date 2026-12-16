export type Provider =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "groq";

export type ModelTier =
  | "flagship"
  | "mid"
  | "small";

export interface TokenPricing {
  input: number;
  output: number;
}

export interface CachePricing {
  read: number;
  write?: number;
  minimumPrefixTokens?: number;
  ttlSeconds?: number;

  // New: Cost of storing cached tokens
  storagePerMillionTokensPerHour?: number;
}

export interface PricingBand {
  maxInputTokens?: number;
  standard: TokenPricing;
  batch?: TokenPricing;
  caching?: CachePricing[];

  // New: Combined batch and caching discount
  batchCacheMultiplier?: number;
}

export interface LLMModel {
  id: string;
  name: string;
  provider: Provider;
  tier: ModelTier;
  contextWindow: number;
  pricing: PricingBand[];
  pricingSource: string;
  verifiedOn: string;
  notes?: string[];

  // New: Indicates an experimental model
  preview?: boolean;
}