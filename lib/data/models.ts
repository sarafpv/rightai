import type {
  LLMModel,
  ModelTier,
  PricingBand,
} from "@/types/model";

// Pricing source and verification date
const OPENAI_SOURCE =
  "https://developers.openai.com/api/docs/pricing";

const VERIFIED_ON = "2026-12-16";

// Generate an OpenAI pricing band
function createOpenAIPricingBand(
  input: number,
  output: number,
  cachedInput: number
): PricingBand {
  return {
    standard: {
      input,
      output,
    },

    batch: {
      input: input * 0.5,
      output: output * 0.5,
    },

    batchCacheMultiplier: 0.5,

    caching: [
      {
        read: cachedInput,
        write: input * 1.25,
        minimumPrefixTokens: 1024,
        ttlSeconds: 1800,
      },
      {
        read: cachedInput,
        write: input * 2.5,
        minimumPrefixTokens: 1024,
        ttlSeconds: 43200,
      },
    ],
  };
}

// Generate a complete OpenAI model
function createOpenAIModel(
  id: string,
  name: string,
  tier: ModelTier,
  input: number,
  output: number,
  cachedInput: number
): LLMModel {
  return {
    id,
    name,
    provider: "openai",
    tier,
    contextWindow: 1050000,

    pricing: [
      {
        ...createOpenAIPricingBand(
          input,
          output,
          cachedInput
        ),
        maxInputTokens: 272000,
      },

      createOpenAIPricingBand(
        input * 2,
        output * 1.5,
        cachedInput * 2
      ),
    ],

    pricingSource: OPENAI_SOURCE,
    verifiedOn: VERIFIED_ON,
    preview: false,
  };
}

// AI model catalogue
export const models: LLMModel[] = [
  createOpenAIModel(
    "gpt-6.3-astra",
    "GPT-6.3 Astra",
    "flagship",
    8,
    40,
    0.4
  ),

  createOpenAIModel(
    "gpt-6.2-sol",
    "GPT-6.2 Sol",
    "mid",
    2,
    10,
    0.1
  ),

  createOpenAIModel(
    "gpt-6.1-terra",
    "GPT-6.1 Terra",
    "mid",
    1,
    5,
    0.05
  ),

  createOpenAIModel(
    "gpt-6-luna",
    "GPT-6 Luna",
    "small",
    0.1,
    0.5,
    0.01
  ),
];