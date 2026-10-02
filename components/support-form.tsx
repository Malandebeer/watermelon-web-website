"use client";

import { useMemo, useState } from "react";
import Heart from "lucide-react/dist/esm/icons/heart.mjs";
import ShieldCheck from "lucide-react/dist/esm/icons/shield-check.mjs";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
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

  function validate() {
    if (!configured) {
      setError("Payments aren’t available right now. Please try again later.");
      return false;
    }
    if (!Number.isFinite(amountLocal) || amountLocal <= 0) {
      setError("Enter an amount you’d like to contribute.");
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
      return false;
    }
    if (amountZar > SUPPORT_MAX_ZAR) {
      setError("That’s a bit high for this form. Email me for larger contributions.");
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
          <span className={styles.regionDot} aria-hidden />
          {currency.countryCode} · {currency.currency}
        </span>
      </div>

      <form
        className={styles.form}
        action="/api/support/checkout"
        method="post"
        acceptCharset="utf-8"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="currency" value={currency.currency} />

        <ToggleButtonGroup
          exclusive
          aria-label="Suggested amounts"
          value={selectedPreset ?? null}
          onChange={(_, value: number | null) => {
            if (value !== null) setAmountInput(String(value));
          }}
        >
          {presetLocals.map((preset) => (
            <ToggleButton key={preset.zar} value={preset.local}>
              {formatMoney(preset.local, currency.currency, currency.locale)}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <TextField
          id="support-amount"
          name="amount"
          type="number"
          label={`Custom amount (${currency.currency})`}
          value={amountInput}
          onChange={(event) => setAmountInput(event.target.value)}
          required
          placeholder="0"
          helperText="Any amount is fine."
          slotProps={{
            htmlInput: { inputMode: "decimal", min: 0, step: currency.currency === "JPY" ? 1 : 0.01 },
          }}
        />

        {Number.isFinite(amountZar) && currency.currency !== "ZAR" ? (
          <div className={styles.conversion}>
            <span>PayFast charges in ZAR</span>
            <strong>{formatMoney(amountZar, "ZAR", "en-ZA")}</strong>
          </div>
        ) : null}

        <div className={styles.fieldRow}>
          <TextField
            id="support-name"
            name="name"
            label={<>Name <span style={{ fontWeight: 500, opacity: 0.55 }}>(optional)</span></>}
            autoComplete="given-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
          />
          <TextField
            id="support-email"
            name="email"
            type="email"
            label={<>Email <span style={{ fontWeight: 500, opacity: 0.55 }}>(optional)</span></>}
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@email.com"
          />
        </div>

        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}

        {!configured ? (
          <p className={styles.warn}>Checkout isn’t configured on this environment yet.</p>
        ) : null}

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          startIcon={<Heart aria-hidden="true" />}
          loading={submitting}
          loadingPosition="start"
          disabled={!configured}
        >
          {submitting
            ? "Opening secure checkout…"
            : selectedLabel
              ? `Support me · ${selectedLabel}`
              : "Support me"}
        </Button>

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
