"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Check from "lucide-react/dist/esm/icons/check.mjs";
import { useFormMotion } from "@/lib/use-form-motion";
import Heart from "lucide-react/dist/esm/icons/heart.mjs";
import ShieldCheck from "lucide-react/dist/esm/icons/shield-check.mjs";
import {
  formatMoney,
  localToZar,
  SUPPORT_MAX_ZAR,
  SUPPORT_MIN_ZAR,
  zarToFriendlyLocal,
  zarToLocal,
  type CurrencyContext,
} from "@/lib/currency";
import styles from "@/app/support/support.module.css";

type SupportFormProps = {
  currency: CurrencyContext;
  presetsZar: readonly number[];
  configured: boolean;
};

/**
 * Posts amount to /api/support/checkout → auto-submit HTML → PayFast.
 * After payment, PayFast redirects to /support/thanks.
 */
export function SupportForm({ currency, presetsZar, configured }: SupportFormProps) {
  const defaultLocal = zarToFriendlyLocal(presetsZar[1] ?? 100, currency);
  const [amountInput, setAmountInput] = useState(String(defaultLocal));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<"amount" | "email" | null>(null);
  const [submitAttempt, setSubmitAttempt] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useFormMotion(formRef, `${error}:${submitAttempt}`, amountInput);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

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
        local: zarToFriendlyLocal(zar, currency),
      })),
    [presetsZar, currency],
  );

  useEffect(() => {
    if (!error) return;
    if (errorField === "amount") amountRef.current?.focus();
    else if (errorField === "email") emailRef.current?.focus();
    else errorRef.current?.focus();
  }, [error, errorField, submitAttempt]);

  useEffect(() => {
    const restore = () => setSubmitting(false);
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  const minimumLabel = formatMoney(
    zarToLocal(SUPPORT_MIN_ZAR, currency.rateFromZar), currency.currency, currency.locale,
  );

  function fieldError(field: "amount" | "email") {
    return error && errorField === field ? (
      <p id={`support-${field}-error`} className={styles.error} role="alert">{error}</p>
    ) : null;
  }

  function validate() {
    if (!configured) {
      setErrorField(null);
      setError("Payments aren’t available right now. Please try again later.");
      return false;
    }
    if (!Number.isFinite(amountLocal) || amountLocal <= 0) {
      setErrorField("amount");
      setError("Enter an amount you’d like to contribute.");
      return false;
    }
    if (!Number.isFinite(amountZar) || amountZar < SUPPORT_MIN_ZAR) {
      setErrorField("amount");
      setError(
        `Minimum is about ${formatMoney(
          zarToLocal(SUPPORT_MIN_ZAR, currency.rateFromZar),
          currency.currency,
          currency.locale,
        )}.`,
      );
      return false;
    }
    if (amountZar > SUPPORT_MAX_ZAR) {
      setErrorField("amount");
      setError("That’s a bit high for this form. Email me for larger contributions.");
      return false;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorField("email");
      setError("Enter a valid email address or leave this optional field empty.");
      return false;
    }
    setError(null);
    setErrorField(null);
    return true;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (submitting) {
      event.preventDefault();
      return;
    }
    setSubmitAttempt((attempt) => attempt + 1);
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
        ref={formRef}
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
                  if (errorField === "amount") { setError(null); setErrorField(null); }
                }}
              >
                {formatMoney(preset.local, currency.currency, currency.locale)}
                <Check data-choice-mark aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className={styles.field} data-motion-field>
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
              if (errorField === "amount") { setError(null); setErrorField(null); }
            }}
            aria-invalid={errorField === "amount"}
            aria-describedby={`support-amount-hint${errorField === "amount" ? " support-amount-error" : ""}`}
          />
          {fieldError("amount")}
          <span id="support-amount-hint" className={styles.hint}>
            {currency.currency === "ZAR" ? "Minimum" : "Minimum approximately"} {minimumLabel}.
          </span>
        </div>

        {Number.isFinite(amountZar) && currency.currency !== "ZAR" ? (
          <div className={styles.conversion}>
            <span>PayFast charges in ZAR</span>
            <strong>{formatMoney(amountZar, "ZAR", "en-ZA")}</strong>
          </div>
        ) : null}

        <div className={styles.fieldRow}>
          <div className={styles.field} data-motion-field>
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
          <div className={styles.field} data-motion-field>
            <label htmlFor="support-email">
              Email <span className={styles.optional}>(optional)</span>
            </label>
            <input
              id="support-email"
              ref={emailRef}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@studio.com…"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errorField === "email") { setError(null); setErrorField(null); }
              }}
              aria-invalid={errorField === "email"}
              aria-describedby={errorField === "email" ? "support-email-error" : undefined}
            />
            {fieldError("email")}
          </div>
        </div>

        {error && !errorField ? (
          <p ref={errorRef} className={styles.error} role="alert" tabIndex={-1}>
            {error}
          </p>
        ) : null}

        {!configured ? (
          <p className={styles.warn}>Payments aren’t available right now. Please try again later.</p>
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
