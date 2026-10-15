"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Heart from "lucide-react/dist/esm/icons/heart.mjs";
import ShieldCheck from "lucide-react/dist/esm/icons/shield-check.mjs";
import {
  formatMoney,
  localToZar,
  SUPPORT_MAX_ZAR,
  SUPPORT_MIN_ZAR,
  zarToLocal,
  type CurrencyContext,
} from "@/lib/currency";
import styles from "@/app/support/support.module.css";

type SupportFormProps = {
  currency: CurrencyContext;
  presetsZar: readonly number[];
  configured: boolean;
};

function roundLocal(amount: number, currency: string) {
  if (currency === "JPY") return Math.round(amount);
  return Math.round(amount * 100) / 100;
}

/**
 * Posts amount to /api/support/checkout → auto-submit HTML → PayFast.
 * After payment, PayFast redirects to /support/thanks.
 */
export function SupportForm({ currency, presetsZar, configured }: SupportFormProps) {
  const defaultLocal = roundLocal(
    zarToLocal(presetsZar[1] ?? 100, currency.rateFromZar),
    currency.currency,
  );
  const [amountInput, setAmountInput] = useState(String(defaultLocal));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);

  const amountLocal = useMemo(() => {
    const parsed = Number(amountInput);
    return Number.isFinite(parsed) ? parsed : NaN;
  }, [amountInput]);

  const amountZar = useMemo(() => {
    if (!Number.isFinite(amountLocal) || amountLocal <= 0) return NaN;
    return localToZar(amountLocal, currency.rateFromZar);
  }, [amountLocal, currency.rateFromZar]);

  const presetLocals = useMemo(
    () =>
      presetsZar.map((zar) => ({
        zar,
        local: roundLocal(zarToLocal(zar, currency.rateFromZar), currency.currency),
      })),
    [presetsZar, currency.rateFromZar, currency.currency],
  );

  useEffect(() => {
    if (!error) return;
    errorRef.current?.focus();
  }, [error]);

  function validate() {
    if (!configured) {
      setError("Payments aren’t available right now. Please try again later.");
      return false;
    }
    if (!Number.isFinite(amountLocal) || amountLocal <= 0) {
      setError("Enter an amount you’d like to contribute.");
      amountRef.current?.focus();
      return false;
    }
    if (!Number.isFinite(amountZar) || amountZar < SUPPORT_MIN_ZAR) {
      setError(
        `Minimum is about ${formatMoney(
          zarToLocal(SUPPORT_MIN_ZAR, currency.rateFromZar),
          currency.currency,
          currency.locale,
        )}.`,
      );
      amountRef.current?.focus();
      return false;
    }
    if (amountZar > SUPPORT_MAX_ZAR) {
      setError("That’s a bit high for this form. Email me for larger contributions.");
      amountRef.current?.focus();
      return false;
    }
    setError(null);
    return true;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (!validate()) {
      event.preventDefault();
      return;
    }
    setSubmitting(true);
  }

  const selectedPreset = presetLocals.find(
    (preset) => Number.isFinite(amountLocal) && Math.abs(amountLocal - preset.local) < 0.005,
  )?.local;

  const selectedLabel =
    Number.isFinite(amountLocal) && amountLocal > 0
      ? formatMoney(amountLocal, currency.currency, currency.locale)
      : null;

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <h2>Choose an amount</h2>
          <p>
            Any amount helps. You’ll complete payment securely on PayFast, then land back here.
          </p>
        </div>
        <span className={styles.regionBadge} title="Detected from your connection">
          {currency.countryCode} {currency.currency}
        </span>
      </div>

      <form
        className={styles.form}
        action="/api/support/checkout"
        method="post"
        acceptCharset="utf-8"
        onSubmit={handleSubmit}
        noValidate
      >
        <input type="hidden" name="currency" value={currency.currency} />

        <div className={styles.presets} role="group" aria-label="Suggested amounts">
          {presetLocals.map((preset) => {
            const selected = selectedPreset === preset.local;
            return (
              <button
                key={preset.zar}
                type="button"
                className={`${styles.preset}${selected ? ` ${styles.presetSelected}` : ""}`}
                aria-pressed={selected}
                onClick={() => {
                  setAmountInput(String(preset.local));
                  setError(null);
                }}
              >
                {formatMoney(preset.local, currency.currency, currency.locale)}
              </button>
            );
          })}
        </div>

        <div className={styles.field}>
          <label htmlFor="support-amount">
            Custom amount ({currency.currency})
          </label>
          <input
            ref={amountRef}
            id="support-amount"
            name="amount"
            type="number"
            inputMode="decimal"
            autoComplete="transaction-amount"
            min={0}
            step={currency.currency === "JPY" ? 1 : 0.01}
            required
            placeholder="50…"
            value={amountInput}
            onChange={(event) => {
              setAmountInput(event.target.value);
              if (error) setError(null);
            }}
            aria-invalid={Boolean(error)}
            aria-describedby="support-amount-hint"
          />
          <span id="support-amount-hint" className={styles.hint}>
            Any amount is fine.
          </span>
        </div>

        {Number.isFinite(amountZar) && currency.currency !== "ZAR" ? (
          <div className={styles.conversion}>
            <span>PayFast charges in ZAR</span>
            <strong>{formatMoney(amountZar, "ZAR", "en-ZA")}</strong>
          </div>
        ) : null}

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="support-name">
              Name <span className={styles.optional}>(optional)</span>
            </label>
            <input
              id="support-name"
              name="name"
              type="text"
              autoComplete="given-name"
              placeholder="Jordan…"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="support-email">
              Email <span className={styles.optional}>(optional)</span>
            </label>
            <input
              id="support-email"
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@studio.com…"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        </div>

        {error ? (
          <p ref={errorRef} className={styles.error} role="alert" tabIndex={-1}>
            {error}
          </p>
        ) : null}

        {!configured ? (
          <p className={styles.warn}>Checkout isn’t configured on this environment yet.</p>
        ) : null}

        <button
          type="submit"
          className={styles.submit}
          disabled={!configured || submitting}
          aria-busy={submitting}
        >
          <Heart aria-hidden="true" />
          {submitting
            ? "Opening secure checkout…"
            : selectedLabel
              ? `Support with ${selectedLabel}`
              : "Support me"}
        </button>

        <p className={styles.secure}>
          <ShieldCheck aria-hidden="true" />
          <span>
            Encrypted PayFast checkout. Card details never touch this site. After payment you’re
            redirected here automatically.
          </span>
        </p>
      </form>
    </div>
  );
}
