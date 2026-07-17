"use client";

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import {
  formatMoney,
  localToZar,
  SUPPORT_MAX_ZAR,
  SUPPORT_MIN_ZAR,
  zarToLocal,
  type CurrencyContext,
} from "@/lib/currency";

type SupportFormProps = {
  currency: CurrencyContext;
  presetsZar: readonly number[];
  configured: boolean;
};

/**
 * Posts amount to our checkout API as a normal form submit.
 * The API returns an auto-submit HTML page that sends the buyer to PayFast.
 * After payment, PayFast redirects back to /support/thanks automatically.
 */
export function SupportForm({ currency, presetsZar, configured }: SupportFormProps) {
  const defaultLocal = zarToLocal(presetsZar[1] ?? 100, currency.rateFromZar);
  const [amountInput, setAmountInput] = useState(
    String(
      Math.round(defaultLocal * (currency.currency === "JPY" ? 1 : 100)) /
        (currency.currency === "JPY" ? 1 : 100),
    ),
  );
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
      presetsZar.map((zar) => {
        const local = zarToLocal(zar, currency.rateFromZar);
        const rounded =
          currency.currency === "JPY" ? Math.round(local) : Math.round(local * 100) / 100;
        return { zar, local: rounded };
      }),
    [presetsZar, currency.rateFromZar, currency.currency],
  );

  function validate() {
    if (!configured) {
      setError("Support payments are not set up yet. Please check back soon.");
      return false;
    }

    if (!Number.isFinite(amountLocal) || amountLocal <= 0) {
      setError("Enter an amount you would like to contribute.");
      return false;
    }

    if (!Number.isFinite(amountZar) || amountZar < SUPPORT_MIN_ZAR) {
      setError(
        `Please choose at least about ${formatMoney(
          zarToLocal(SUPPORT_MIN_ZAR, currency.rateFromZar),
          currency.currency,
          currency.locale,
        )}.`,
      );
      return false;
    }

    if (amountZar > SUPPORT_MAX_ZAR) {
      setError(
        "That amount is a bit high for this form. Email me if you want to contribute more.",
      );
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
    // Allow native form POST to /api/support/checkout (returns auto-submit HTML → PayFast).
    setSubmitting(true);
  }

  return (
    <Box
      component="form"
      action="/api/support/checkout"
      method="post"
      acceptCharset="utf-8"
      onSubmit={handleSubmit}
      sx={{
        p: { xs: 3, md: 4 },
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        boxShadow: "0 18px 50px rgba(23, 57, 46, 0.06)",
      }}
    >
      <Stack spacing={3}>
        <Stack spacing={0.75}>
          <Typography variant="overline" color="primary">
            Choose an amount
          </Typography>
          <Typography variant="h4" component="h2" sx={{ fontSize: { xs: "1.45rem", md: "1.7rem" } }}>
            Support in {currency.currency}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Detected region: {currency.countryCode}. Amounts show in your local currency; PayFast
            processes the payment in ZAR (South African Rand)
            {currency.currency !== "ZAR" ? " at the live conversion rate" : ""}. After you pay, you
            are sent back here automatically.
          </Typography>
        </Stack>

        <input type="hidden" name="currency" value={currency.currency} />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(3, minmax(0, 1fr))",
            },
            gap: 1.25,
          }}
        >
          {presetLocals.map((preset) => {
            const selected =
              Number.isFinite(amountLocal) && Math.abs(amountLocal - preset.local) < 0.005;
            return (
              <Button
                key={preset.zar}
                type="button"
                variant={selected ? "contained" : "outlined"}
                onClick={() => setAmountInput(String(preset.local))}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 700,
                  ...(selected
                    ? {
                        bgcolor: "#F17969",
                        color: "#17392E",
                        borderColor: "#F17969",
                        "&:hover": { bgcolor: "#F58B7E", borderColor: "#F58B7E" },
                      }
                    : {
                        borderColor: "divider",
                        color: "text.primary",
                      }),
                }}
              >
                {formatMoney(preset.local, currency.currency, currency.locale)}
              </Button>
            );
          })}
        </Box>

        <TextField
          label={`Custom amount (${currency.currency})`}
          name="amount"
          type="number"
          value={amountInput}
          onChange={(event) => setAmountInput(event.target.value)}
          required
          fullWidth
          slotProps={{
            htmlInput: {
              inputMode: "decimal",
              min: 0,
              step: currency.currency === "JPY" ? 1 : 0.01,
            },
          }}
          helperText={
            Number.isFinite(amountZar) && currency.currency !== "ZAR"
              ? `About ${formatMoney(amountZar, "ZAR", "en-ZA")} will be charged via PayFast`
              : "You choose the amount — any contribution helps."
          }
        />

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <TextField
            label="Name (optional)"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            fullWidth
            autoComplete="given-name"
          />
          <TextField
            label="Email (optional)"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            fullWidth
            autoComplete="email"
            helperText="If set, PayFast can email you a payment confirmation."
          />
        </Stack>

        {error ? (
          <Typography variant="body2" color="error" role="alert">
            {error}
          </Typography>
        ) : null}

        {!configured ? (
          <Typography variant="body2" color="text.secondary">
            PayFast is not connected on this environment yet. Add{" "}
            <code>PAYFAST_MERCHANT_ID</code> and <code>PAYFAST_MERCHANT_KEY</code> on the server to
            enable checkout.
          </Typography>
        ) : null}

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={submitting || !configured}
          startIcon={<FavoriteBorderIcon />}
          sx={{
            alignSelf: { sm: "flex-start" },
            px: 3,
            py: 1.4,
            borderRadius: 999,
            bgcolor: "#17392E",
            color: "#F7F4ED",
            textTransform: "none",
            fontWeight: 700,
            "&:hover": { bgcolor: "#0f2920" },
          }}
        >
          {submitting
            ? "Redirecting to PayFast…"
            : Number.isFinite(amountLocal) && amountLocal > 0
              ? `Support me · ${formatMoney(amountLocal, currency.currency, currency.locale)}`
              : "Support me"}
        </Button>

        <Typography variant="caption" color="text.secondary">
          Secure checkout on PayFast. After a successful payment you are redirected back to this
          site automatically. Card details never touch this website.
        </Typography>
      </Stack>
    </Box>
  );
}
