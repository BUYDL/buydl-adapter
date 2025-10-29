import { z } from "zod";

export const estimationSchema = z.object({
  estimation: z.object({
    estimate_id: z.string(),
    ttl_seconds: z.number(),
    computed_at: z.string(), // ISO datetime
    path: z.object({
      lending: z.object({
        protocol: z.string(),
        marketId: z.string(),
        chainId: z.string(),
      }),
      collateral_asset: z.object({
        chainId: z.string(),
        standard: z.string(),
        symbol: z.string(),
        decimals: z.number(),
      }),
      debt_asset: z.object({
        chainId: z.string(),
        standard: z.string(),
        symbol: z.string(),
        decimals: z.number(),
      }),
    }),
    payment: z.object({
      principal_usd: z.number(),
      borrow_amount_usd: z.number(),
      borrow_symbol: z.string(),
      pay_chain: z.string(),
    }),
    risk: z.object({
      ltv_target: z.number(),
      liq_threshold: z.number(),
      hf_target: z.number(),
      price_floor_HF_1_1: z.object({
        asset: z.string(),
        usd: z.number(),
      }),
    }),
    collateral: z.object({
      required_amount: z.number(),
      buffer_pct: z.number(),
    }),
    rates: z.object({
      borrow_apr: z.number(),
      collateral_yield_apr: z.number(),
      net_apr: z.number(),
    }),
  }),
  available: z.boolean(),
});

export type Estimation = z.infer<typeof estimationSchema>;
