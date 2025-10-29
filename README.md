BUYDL: Buy without selling

A collateralized purchase and savings system for the age of inflation.


# estimation

Request payload
{
    "collateral": [
        "SOL"
    ],
    "stablecoin_preference": [
        "USDC"
    ],
    "risk_profile": "BALANCED"
}

Response
{
    "estimation":
    {
        "estimate_id": "EST-01K8QXRC50198CKHKHNPV7GB6H",
        "ttl_seconds": 20,
        "computed_at": "2025-10-29T12:05:50.881020293Z",
        "path":
        {
            "lending":
            {
                "protocol": "KAMINO",
                "marketId": "<market-id>",
                "chainId": "eip155:1"
            },
            "collateral_asset":
            {
                "chainId": "eip155:1",
                "standard": "NATIVE",
                "symbol": "SOL",
                "decimals": 9
            },
            "debt_asset":
            {
                "chainId": "eip155:1",
                "standard": "SPL",
                "symbol": "USDC",
                "decimals": 6
            }
        },
        "payment":
        {
            "principal_usd": 256.120000,
            "borrow_amount_usd": 256.270000,
            "borrow_symbol": "USDC",
            "pay_chain": "eip155:1"
        },
        "risk":
        {
            "ltv_target": 0.400000,
            "liq_threshold": 0.850000,
            "hf_target": 1.800000,
            "price_floor_HF_1_1":
            {
                "asset": "SOL",
                "usd": 70.588236
            }
        },
        "collateral":
        {
            "required_amount": 4.698283334,
            "buffer_pct": 0.100000
        },
        "rates":
        {
            "borrow_apr": 0.075000,
            "collateral_yield_apr": 0.000000,
            "net_apr": 0.075000
        },
        "fees":
        {}
    },
    "available": true
}