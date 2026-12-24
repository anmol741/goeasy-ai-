"use client";

import { useId, useState } from "react";
import type { CalculatorCopy } from "@/lib/hospitality-content";

const cad = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 0 });

// Simple extra-revenue calculator, based on the home-page ROI calculator.
// Both fields start empty: the owner enters their own numbers, and we only
// multiply them. No preset results, no plan prices.
export default function HospitalityCalculator({
  copy,
}: {
  copy: CalculatorCopy;
}) {
  const valueId = useId();
  const countId = useId();
  const [value, setValue] = useState("");
  const [count, setCount] = useState("");

  const v = Number(value);
  const c = Number(count);
  const ready = value !== "" && count !== "" && v >= 0 && c >= 0;
  const monthly = ready ? v * c : null;

  const fieldClass =
    "w-full min-w-0 bg-transparent py-3 text-base font-semibold text-cream outline-none placeholder:font-normal placeholder:text-cream/40";

  return (
    <section
      id="calculator"
      aria-labelledby={`${valueId}-heading`}
      className="bg-navy-900 py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id={`${valueId}-heading`}
            className="font-display text-3xl font-semibold text-cream sm:text-4xl"
          >
            What could more orders or bookings{" "}
            <span className="text-gold-500">be worth to you?</span>
          </h2>
          <p className="mt-4 text-cream/70">
            Enter your own numbers. We simply multiply them for you.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-xl border border-white/10 bg-navy-950 p-6 sm:p-8">
            <div className="flex flex-col gap-2">
              <label htmlFor={valueId} className="text-sm font-medium text-cream/85">
                {copy.valueLabel}
              </label>
              <div className="flex items-center rounded-lg border border-white/10 bg-navy-900 px-4 focus-within:border-gold-500">
                <span className="pr-1 text-sm text-cream/60">C$</span>
                <input
                  id={valueId}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  placeholder="Enter amount"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className={fieldClass}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={countId} className="text-sm font-medium text-cream/85">
                {copy.countLabel}
              </label>
              <div className="flex items-center rounded-lg border border-white/10 bg-navy-900 px-4 focus-within:border-gold-500">
                <input
                  id={countId}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  placeholder="Enter number"
                  value={count}
                  onChange={(e) => setCount(e.target.value)}
                  className={fieldClass}
                />
              </div>
            </div>
          </div>

          <div
            aria-live="polite"
            className="flex flex-col justify-center rounded-xl border border-gold-500/40 bg-navy-950 p-6 ring-1 ring-gold-500/20 sm:p-8"
          >
            <p className="text-xs font-semibold tracking-wide text-gold-400 uppercase">
              Your estimate, not a promise
            </p>
            <dl className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium tracking-wide text-cream/60 uppercase">
                  Extra per month
                </dt>
                <dd className="mt-1 font-display text-3xl font-semibold text-cream">
                  {monthly === null ? "—" : `C$${cad.format(monthly)}`}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium tracking-wide text-cream/60 uppercase">
                  Extra per year
                </dt>
                <dd className="mt-1 font-display text-3xl font-semibold text-cream">
                  {monthly === null ? "—" : `C$${cad.format(monthly * 12)}`}
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-xs text-cream/60">
              {copy.valueLabel} × {copy.countLabel.toLowerCase()}. This only
              multiplies the numbers you enter. It is not a forecast and real
              results vary.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
