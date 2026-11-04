import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

const appUrl = "https://www.watermelon-web.com";
const plans = {
  "new-website-build": { amount: "499.00", name: "Watermelon Web — monthly website plan", recurring: true, frequency: "3" },
  "upgrade-existing-site": { amount: "2000.00", name: "Watermelon Web — existing-site upgrade", recurring: false, frequency: "" },
} as const;
const encode = (value: string) => encodeURIComponent(value).replace(/%20/g, "+");
function formEncode(params: Record<string, string>) {
  return Object.entries(params).filter(([, value]) => value !== "").sort(([a], [b]) => a.localeCompare(b)).map(([key, value]) => `${encode(key)}=${encode(value)}`).join("&");
}
export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => ({}));
  const plan = payload && typeof payload === "object" && "plan" in payload && typeof payload.plan === "string" ? payload.plan : "";
  const selected = plans[plan as keyof typeof plans];
  const merchantId = process.env.PAYFAST_MERCHANT_ID;
  const merchantKey = process.env.PAYFAST_MERCHANT_KEY;
  const passphrase = process.env.PAYFAST_PASSPHRASE;
  if (!selected || !merchantId || !merchantKey || !passphrase) return NextResponse.json({ error: "Checkout is not configured yet." }, { status: 503 });
  const params: Record<string, string> = {
    merchant_id: merchantId, merchant_key: merchantKey, return_url: `${appUrl}/payment/success`, cancel_url: `${appUrl}/payment/cancelled`,
    notify_url: `${appUrl}/api/payfast/itn`, m_payment_id: randomUUID(), amount: selected.amount, item_name: selected.name,
  };
  if (selected.recurring) Object.assign(params, { subscription_type: "1", billing_date: new Date().toISOString().slice(0, 10), recurring_amount: selected.amount, frequency: selected.frequency, cycles: "0" });
  const source = formEncode({ ...params, passphrase });
  params.signature = createHash("md5").update(source).digest("hex");
  return NextResponse.json({ paymentUrl: `https://www.payfast.co.za/eng/process?${formEncode(params)}` });
}
