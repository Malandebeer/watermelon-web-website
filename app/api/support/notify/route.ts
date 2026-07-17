import { NextResponse } from "next/server";

/**
 * PayFast Instant Transaction Notification (ITN) endpoint.
 * PayFast POSTs payment status server-to-server after a payment attempt.
 * Must respond with a plain 200 so PayFast stops retrying.
 *
 * @see https://developers.payfast.co.za/docs#step_4_itn
 */
export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let payload: Record<string, string> = {};

    if (contentType.includes("application/x-www-form-urlencoded")) {
      const text = await request.text();
      payload = Object.fromEntries(new URLSearchParams(text).entries());
    } else if (contentType.includes("application/json")) {
      payload = (await request.json()) as Record<string, string>;
    } else {
      try {
        const text = await request.text();
        payload = Object.fromEntries(new URLSearchParams(text).entries());
      } catch {
        payload = {};
      }
    }

    const summary = {
      payment_status: payload.payment_status,
      pf_payment_id: payload.pf_payment_id,
      m_payment_id: payload.m_payment_id,
      amount_gross: payload.amount_gross,
      amount_fee: payload.amount_fee,
      amount_net: payload.amount_net,
      item_name: payload.item_name,
      email_address: payload.email_address,
    };

    if (payload.payment_status === "COMPLETE") {
      console.info("PayFast support payment COMPLETE", summary);
    } else {
      console.info("PayFast support ITN received", summary);
    }
  } catch (error) {
    console.error("PayFast ITN parse failed", error);
  }

  // PayFast expects a simple 200 OK body.
  return new NextResponse("OK", {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function GET() {
  return new NextResponse("PayFast ITN endpoint", {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
