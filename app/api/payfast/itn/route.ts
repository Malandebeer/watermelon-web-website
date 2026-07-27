import { createHash } from "node:crypto";

const encode = (value: string) => encodeURIComponent(value).replace(/%20/g, "+");
function formEncode(params: Record<string, string>) {
  return Object.entries(params).filter(([, value]) => value !== "").sort(([a], [b]) => a.localeCompare(b)).map(([key, value]) => `${encode(key)}=${encode(value)}`).join("&");
}
export async function POST(request: Request) {
  const raw = await request.text();
  const params = Object.fromEntries(new URLSearchParams(raw).entries());
  const receivedSignature = params.signature;
  delete params.signature;
  const passphrase = process.env.PAYFAST_PASSPHRASE;
  if (!receivedSignature || !passphrase) return new Response("Invalid notification", { status: 403 });
  const expected = createHash("md5").update(formEncode({ ...params, passphrase })).digest("hex");
  if (receivedSignature !== expected) return new Response("Invalid signature", { status: 403 });
  const validation = await fetch("https://www.payfast.co.za/eng/query/validate", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: raw });
  if (!validation.ok || (await validation.text()).trim() !== "VALID") return new Response("Invalid notification", { status: 403 });
  return new Response("OK");
}
