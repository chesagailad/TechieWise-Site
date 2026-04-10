import crypto from "node:crypto";

const SANDBOX = process.env.PAYFAST_SANDBOX !== "false";

export const payfastConfig = {
  merchantId: process.env.PAYFAST_MERCHANT_ID || "10000100",
  merchantKey: process.env.PAYFAST_MERCHANT_KEY || "46f0cd694581a",
  passphrase: process.env.PAYFAST_PASSPHRASE || "jt7NOE43FZPn",
  host: SANDBOX ? "sandbox.payfast.co.za" : "www.payfast.co.za",
  processUrl: SANDBOX
    ? "https://sandbox.payfast.co.za/eng/process"
    : "https://www.payfast.co.za/eng/process",
  validateUrl: SANDBOX
    ? "https://sandbox.payfast.co.za/eng/query/validate"
    : "https://www.payfast.co.za/eng/query/validate",
};

/**
 * Generates a PayFast MD5 signature from an ordered set of key-value pairs.
 * Keys/values are URL-encoded (uppercase hex), spaces as '+', then MD5 hashed.
 */
export function generateSignature(
  data: Record<string, string>,
  passphrase?: string
): string {
  const params = Object.entries(data)
    .filter(([, v]) => v !== "")
    .map(([k, v]) => `${k}=${encodeURIComponent(v.trim()).replace(/%20/g, "+")}`)
    .join("&");

  const withPassphrase = passphrase
    ? `${params}&passphrase=${encodeURIComponent(passphrase.trim()).replace(/%20/g, "+")}`
    : params;

  return crypto.createHash("md5").update(withPassphrase).digest("hex");
}

/**
 * Builds the complete PayFast payment data payload for a given order,
 * including the generated signature.
 */
export function buildPayfastPayload(opts: {
  orderId: string;
  amount: number;
  itemName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  baseUrl: string;
}): Record<string, string> {
  const data: Record<string, string> = {
    merchant_id: payfastConfig.merchantId,
    merchant_key: payfastConfig.merchantKey,
    return_url: `${opts.baseUrl}/payment/success?order_id=${opts.orderId}`,
    cancel_url: `${opts.baseUrl}/payment/cancel?order_id=${opts.orderId}`,
    notify_url: `${opts.baseUrl}/api/payfast/notify`,
    name_first: opts.firstName,
    name_last: opts.lastName,
    email_address: opts.email,
    cell_number: opts.phone,
    m_payment_id: opts.orderId,
    amount: opts.amount.toFixed(2),
    item_name: opts.itemName,
    item_description: `TechieWise Order ${opts.orderId.slice(0, 8)}`,
    email_confirmation: "1",
    confirmation_address: "info@techiewise.co.za",
  };

  const signature = generateSignature(data, payfastConfig.passphrase);
  return { ...data, signature };
}

/**
 * Validates an incoming ITN (Instant Transaction Notification) from PayFast.
 * Returns true only if the signature matches.
 */
export function validateItnSignature(
  postData: Record<string, string>
): boolean {
  const receivedSig = postData.signature;
  if (!receivedSig) return false;

  const dataWithoutSig: Record<string, string> = {};
  for (const [key, val] of Object.entries(postData)) {
    if (key !== "signature") {
      dataWithoutSig[key] = val;
    }
  }

  const expectedSig = generateSignature(dataWithoutSig, payfastConfig.passphrase);
  return expectedSig === receivedSig;
}

/**
 * Confirms the ITN with PayFast's server to prevent spoofing.
 */
export async function confirmItnWithPayfast(
  postData: Record<string, string>
): Promise<boolean> {
  const params = Object.entries(postData)
    .filter(([, v]) => v !== "")
    .map(([k, v]) => `${k}=${encodeURIComponent(v.trim()).replace(/%20/g, "+")}`)
    .join("&");

  try {
    const res = await fetch(payfastConfig.validateUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    });
    const text = await res.text();
    return text.trim() === "VALID";
  } catch {
    return false;
  }
}
