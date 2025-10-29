# 🪙 BUYDL: Buy Without Selling

> A collateralized purchase and savings system for the age of inflation.

---

## 📘 Overview

**BUYDL** enables users to make purchases or build savings **without selling their crypto**.  
It works by using collateralized lending positions to generate stablecoin liquidity (e.g., USDC),  
allowing purchases while keeping long-term crypto exposure.

---

## 🔍 Estimation API

The **Estimation API** calculates how much collateral (e.g., SOL) is needed for a purchase amount,  
based on the selected stablecoin, lending protocol, and user risk profile.

---

### Endpoint

```
POST /estimation
```

---

### Example Request

```json
{
    "amount_usd":123.45,
    "pay_chain":"solana:mainnet",
    "preferences":{
      "collateral":["SOL"],
      "stablecoin_preference":["USDC","USDT"],
      "risk_profile":"BALANCED"
    }
}
```

---

### Example Response

```json
{
  "estimation": {
    "estimate_id": "EST-01K8QXRC50198CKHKHNPV7GB6H",
    "ttl_seconds": 20,
    "computed_at": "2025-10-29T12:05:50.881020293Z",

    "path": {
      "lending": {
        "protocol": "KAMINO",
        "marketId": "<market-id>",
        "chainId": "eip155:1"
      },
      "collateral_asset": {
        "chainId": "eip155:1",
        "standard": "NATIVE",
        "symbol": "SOL",
        "decimals": 9
      },
      "debt_asset": {
        "chainId": "eip155:1",
        "standard": "SPL",
        "symbol": "USDC",
        "decimals": 6
      }
    },

    "payment": {
      "principal_usd": 256.12,
      "borrow_amount_usd": 256.27,
      "borrow_symbol": "USDC",
      "pay_chain": "eip155:1"
    },

    "risk": {
      "ltv_target": 0.4,
      "liq_threshold": 0.85,
      "hf_target": 1.8,
      "price_floor_HF_1_1": {
        "asset": "SOL",
        "usd": 70.588236
      }
    },

    "collateral": {
      "required_amount": 4.698283334,
      "buffer_pct": 0.1
    },

    "rates": {
      "borrow_apr": 0.075,
      "collateral_yield_apr": 0.0,
      "net_apr": 0.075
    },

    "fees": {}
  },
  "available": true
}
```

---

## 📊 Response Fields Overview

| **Section** | **Field** | **Description** |
|--------------|------------|-----------------|
| **estimation** | `estimate_id` | Unique identifier for the estimation |
|  | `ttl_seconds` | Time-to-live of the estimation |
|  | `computed_at` | Timestamp when the estimation was generated |
| **path.lending** | `protocol` | Lending protocol used (e.g., KAMINO) |
|  | `marketId` | Lending market identifier |
|  | `chainId` | Blockchain identifier (CAIP-2 format) |
| **collateral_asset / debt_asset** | `symbol`, `decimals` | Token info for collateral and borrowed asset |
| **payment** | `principal_usd` | Purchase amount in USD |
|  | `borrow_amount_usd` | Borrowed amount including buffer |
|  | `borrow_symbol` | Stablecoin symbol used for borrowing |
|  | `pay_chain` | Chain ID where the payment is executed |
| **risk** | `ltv_target` | Target Loan-To-Value ratio |
|  | `liq_threshold` | Liquidation threshold ratio |
|  | `hf_target` | Target Health Factor |
|  | `price_floor_HF_1_1` | Price of collateral where HF = 1.1 |
| **collateral** | `required_amount` | Required collateral in token units |
|  | `buffer_pct` | Additional safety buffer percentage |
| **rates** | `borrow_apr` | Borrow interest rate (annual) |
|  | `collateral_yield_apr` | Yield on deposited collateral (if applicable) |
|  | `net_apr` | Effective net borrowing rate |
| **fees** | — | Reserved for protocol or transaction fees |

---

## ⚙️ Example Usage

Estimate how much **SOL** collateral is required to buy goods worth **$256**  
using a **balanced** risk profile and borrowing **USDC** via the **KAMINO** lending protocol.

---

### Example cURL Request

```bash
curl -X POST https://api.buydl.io/estimation   -H "Content-Type: application/json"   -d '{
    "amount_usd":256,
    "pay_chain":"solana:mainnet",
    "preferences":{
      "collateral":["SOL"],
      "stablecoin_preference":["USDC"],
      "risk_profile":"BALANCED"
    } 
}'
```

---

## 🔐 Authentication

If the API requires authentication (e.g., for private endpoints),  
include your API key in the request header:

```bash
-H "Authorization: Bearer <YOUR_API_KEY>"
```

---

## 🧠 Notes

- `ltv_target` defines the desired balance between risk and efficiency —  
  lower values reduce liquidation risk but require more collateral.  
- The `ttl_seconds` indicates how long the estimation remains valid;  
  after expiry, prices and risk metrics should be recalculated.  
- The API is designed for **multi-chain** and **multi-collateral** usage.

---

## 🧩 Supported Collaterals & Stablecoins

| **Category** | **Assets** |
|---------------|------------|
| Collaterals | SOL, ETH, BTC |
| Stablecoins | USDC, USDT, DAI |

---

## 📅 Example Use Cases

- **Buy electronics** without selling your long-term SOL holdings.  
- **Lock collateral** to earn yield while maintaining liquidity.  
- **Estimate risk exposure** and safe borrowing limits for cross-chain operations.

---

## 🏗️ Roadmap

- [x] SOL → USDC estimation prototype  
- [ ] Support for multiple protocols (e.g., MarginFi, Drift)  
- [ ] Bridge integration for cross-chain collateral  
- [ ] Web dashboard for end-users  
- [ ] Portfolio-level health tracking  

---

## 🧾 License

© 2025 BUYDL — All rights reserved.  
Open-source modules under **Apache 2.0** license.

---
