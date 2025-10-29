"use client";

import useSWR from "swr";
import { estimationSchema } from "@/app/schemas/buydlEstimationSchema";
import Link from "next/link";
import { SolanaLogo, KaminoLogo } from "@/app/components/custom/Logos";
import { formatter } from "@/app/helper/formatter";

interface IEstimatePayload {
  amount_usd: number;
  pay_chain: string;
  preferences: {
    collateral: string[];
    stablecoin_preference: string[];
    risk_profile: string;
  };
}

const fetcher = async ({
  url,
  payload,
}: {
  url: string;
  payload: IEstimatePayload;
}) => {
  return await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then(async (res) => {
      const result = await res.json();
      return estimationSchema.parse(result);
    })
    .catch(() => {
      return null;
    });
};

export default function Estimation() {
  const url = `https://api.buydl.com/bnpl/estimate`;

  const payload = {
    amount_usd: "215.25",
    pay_chain: "solana:mainnet",
    preferences: {
      collateral: ["SOL"],
      stablecoin_preference: ["USDC"],
      risk_profile: "BALANCED",
    },
  };

  const { data, isLoading } = useSWR({ url, payload }, fetcher);

  const collateral = data?.estimation?.collateral;
  const payment = data?.estimation?.payment;
  const rates = data?.estimation?.rates;
  const risk = data?.estimation?.risk;
  const path = data?.estimation?.path;

  const symbol = path?.collateral_asset?.symbol || "";
  const debtSymbol = payment?.borrow_symbol || "";

  const pct = (v: number, digits = 0) => `${(v * 100).toFixed(digits)}%`;
  const num = (v: number, digits = 3) =>
    Number(v).toFixed(digits).replace(/\.0+$/, "");

  return (
    <div className="rounded-2xl bg-[#001200] px-5 pb-10 sm:px-8">
      <p className="pt-3 text-sm font-semibold text-gray-200">
        Pay using your SOL as collateral
      </p>

      <p className="pt-3 text-sm text-gray-300">
        Deposit your SOL as collateral to instantly borrow USDC and complete
        your purchase, without selling your crypto.
      </p>

      <Link
        href={"https://buydl.com"}
        className="text-sm text-gray-300 underline underline-offset-1"
        target="_blank"
      >
        Learn more about Buydl
      </Link>

      <div
        className={`mt-5 rounded-2xl p-3 text-gray-200 ring-2 ring-gray-200 sm:p-6`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400/90"></span>
            <p className="text-sm">
              Buydl estimation • {data?.available ? "Available" : "Unavailable"}
            </p>
          </div>
        </div>

        <div className={`mt-3 grid grid-cols-2 gap-1 md:gap-1 xl:grid-cols-3`}>
          <div className="mt-1">
            <p className="text-xs tracking-wide text-gray-400">
              {"Collateral required"}
            </p>
            <p className={`mt-0.5 text-sm font-semibold`}>
              {`${collateral && num(collateral.required_amount)} ${symbol}`}
            </p>
          </div>

          <div className="mt-1">
            <p className="text-xs tracking-wide text-gray-400">
              {"You receive"}
            </p>
            <p className={`mt-0.5 text-sm font-semibold`}>
              {`${payment && payment.borrow_amount_usd} ${debtSymbol}`}
            </p>
          </div>

          <div className="mt-1">
            <p className="text-xs tracking-wide text-gray-400">
              {"Borrow APR"}
            </p>
            <p className={`mt-0.5 text-sm`}>
              {rates && pct(rates.borrow_apr, 2)}
            </p>
          </div>

          <div className="mt-1">
            <p className="text-xs tracking-wide text-gray-400">
              {"Target LTV"}
            </p>
            <p className={`mt-0.5 text-sm`}>
              {risk && pct(risk.ltv_target, 0)}
            </p>
          </div>

          <div className="mt-1">
            <p className="text-xs tracking-wide text-gray-400">
              {"Liquidation at"}
            </p>
            <p
              className={`mt-0.5 text-sm`}
            >{`${risk && pct(risk.liq_threshold, 0)} LTV`}</p>
          </div>

          <div className="mt-1">
            <p className="text-xs tracking-wide text-gray-400">
              {"Risk protection"}
            </p>
            <p
              className={`mt-0.5 text-sm`}
            >{`Safe while ${symbol} > ${risk && formatter.currency(risk.price_floor_HF_1_1.usd, "USD", "en")}`}</p>
          </div>

          <div className="mt-1">
            <p className="text-xs tracking-wide text-gray-400">{"Chain"}</p>
            <p className={`mt-0.5 text-sm`}>
              <SolanaLogo className="mt-2 h-[18px] w-auto text-gray-50" />
            </p>
          </div>

          <div className="mt-1">
            <p className="text-xs tracking-wide text-gray-400">{"Provider"}</p>
            {path?.lending?.protocol === "KAMINO" && (
              <Link
                target={"_blank"}
                className="underline underline-offset-2"
                href="https://kamino.com/borrow"
              >
                <KaminoLogo className="h-[34px] w-[100px]" />
              </Link>
            )}
          </div>
        </div>

        {/* Explainer line */}
        <p className="mt-4 text-sm leading-6 text-gray-200">
          You’ll deposit {collateral && num(collateral.required_amount)}{" "}
          {symbol} as collateral to borrow{" "}
          {payment && payment.borrow_amount_usd} {debtSymbol} and pay for your
          order.
        </p>

        {/* Tiny footnote / help */}
        <details className="mt-3 text-xs text-gray-200">
          <summary className="cursor-pointer select-none">
            What if the {symbol} price drops?
          </summary>
          <div className="mt-2">
            If {symbol} falls toward{" "}
            {risk &&
              formatter.currency(risk.price_floor_HF_1_1.usd, "USD", "en")}
            , consider adding collateral or repaying part of the loan to keep
            your LTV below {risk && pct(risk.liq_threshold, 0)} and avoid
            liquidation.
          </div>
        </details>
      </div>
    </div>
  );
}
