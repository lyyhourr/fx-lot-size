"use client";

import { useState } from "react";

export default function XAUUSDLotCalculator() {
  const [accountSize, setAccountSize] = useState<string>("10");
  const [riskPercent, setRiskPercent] = useState<string>("10");
  const [stopLossPips, setStopLossPips] = useState<string>("5");

  const MIN_LOT = 0.01;

  // Convert to numbers for calculations, default to 0 if empty
  const accountSizeNum = accountSize ? parseFloat(accountSize) : 0;
  const riskPercentNum = riskPercent ? parseFloat(riskPercent) : 0;
  const stopLossPipsNum = stopLossPips ? parseFloat(stopLossPips) : 0;

  // Desired risk
  const riskAmount = (accountSizeNum * riskPercentNum) / 100;

  // Calculated lot according to your rule
  const calculatedLot =
    stopLossPipsNum > 0 ? (riskAmount / stopLossPipsNum) * 0.01 : 0;

  const isNotEnoughBalance = calculatedLot > 0 && calculatedLot < MIN_LOT;

  const lotSize = isNotEnoughBalance ? MIN_LOT : calculatedLot;

  const actualLoss = (lotSize / 0.01) * stopLossPipsNum;

  return (
    <div className=" h-dvh bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col p-3 sm:p-6 overflow-hidden">
      <div className="w-full flex-1 flex flex-col overflow-y-auto max-w-lg mx-auto">
        <div className="text-center mb-4 sm:mb-6 flex-shrink-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1 leading-tight">
            XAUUSD Lot Calculator
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm">
            Professional position sizing
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 sm:p-6 shadow-2xl space-y-4 sm:space-y-5 flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            <div className="space-y-1">
              <label className="block text-xs sm:text-sm font-semibold text-slate-200">
                Account Size
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">
                  $
                </span>
                <input
                  type="number"
                  value={accountSize}
                  onChange={(e) => setAccountSize(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full pl-8 pr-4 py-2 sm:py-3 text-sm sm:text-base bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs sm:text-sm font-semibold text-slate-200">
                  Risk Percentage
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={riskPercent}
                    onChange={(e) => setRiskPercent(e.target.value)}
                    placeholder="Enter percentage"
                    className="w-full px-4 py-2 sm:py-3 text-sm sm:text-base bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm">
                    %
                  </span>
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="block text-xs sm:text-sm font-semibold text-slate-200">
                  Stop Loss (Pips)
                </label>
                <input
                  type="number"
                  value={stopLossPips}
                  onChange={(e) => setStopLossPips(e.target.value)}
                  placeholder="Enter pips"
                  className="w-full px-4 py-2 sm:py-3 text-sm sm:text-base bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-700" />

          <div className="space-y-3">
            <div className="bg-slate-700 rounded-lg p-3 sm:p-4">
              <p className="text-slate-400 text-xs font-medium mb-1">
                Recommended Lot Size
              </p>
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-2xl sm:text-3xl font-bold ${
                    isNotEnoughBalance ? "text-red-400" : "text-emerald-400"
                  }`}
                >
                  {lotSize.toFixed(2)}
                </span>
                <span className="text-slate-400 text-xs sm:text-sm">lots</span>
              </div>
            </div>

            {/* Risk Amount */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-slate-700 rounded-lg p-3">
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">
                  Risk Amount
                </p>
                <p className="text-lg sm:text-xl font-bold text-white">
                  ${riskAmount.toFixed(2)}
                </p>
              </div>
              <div className="bg-slate-700 rounded-lg p-3">
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">
                  Actual Loss on SL
                </p>
                <p className="text-lg sm:text-xl font-bold text-white">
                  ${actualLoss.toFixed(2)}
                </p>
              </div>
            </div>

            {isNotEnoughBalance && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                <p className="text-red-400 text-xs sm:text-sm font-medium flex items-start gap-2">
                  <span className="text-base mt-0.5 flex-shrink-0">⚠️</span>
                  <span>
                    <strong>Account too small.</strong> To risk $
                    {riskAmount.toFixed(2)}, you need a larger account or
                    tighter stop loss. Minimum lot is {MIN_LOT}.
                  </span>
                </p>
              </div>
            )}
          </div>

          <div className="bg-slate-700 rounded-lg p-2 sm:p-3 text-center flex-shrink-0">
            <p className="text-slate-400 text-xs">
              Formula:{" "}
              <span className="text-slate-300 font-mono text-xs">
                (Risk ÷ Pips) × 0.01
              </span>
            </p>
          </div>
        </div>

        <p className="text-center text-slate-500 text-xs mt-3 flex-shrink-0">
          Always use appropriate risk management and position sizing
        </p>
      </div>
    </div>
  );
}
