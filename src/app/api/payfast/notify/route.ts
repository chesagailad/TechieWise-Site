import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { validateItnSignature, confirmItnWithPayfast, payfastConfig } from "@/lib/payfast";

export async function POST(request: Request) {
  try {
    const text = await request.text();
    const params = new URLSearchParams(text);
    const postData: Record<string, string> = {};
    params.forEach((value, key) => {
      postData[key] = value;
    });

    // 1. Verify signature
    if (!validateItnSignature(postData)) {
      console.error("PayFast ITN: Invalid signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    // 2. Verify merchant ID
    if (postData.merchant_id !== payfastConfig.merchantId) {
      console.error("PayFast ITN: Merchant ID mismatch");
      return NextResponse.json({ error: "Merchant mismatch" }, { status: 400 });
    }

    // 3. Confirm with PayFast servers (skip in sandbox for local dev)
    const isSandbox = payfastConfig.host.includes("sandbox");
    if (!isSandbox) {
      const valid = await confirmItnWithPayfast(postData);
      if (!valid) {
        console.error("PayFast ITN: Server validation failed");
        return NextResponse.json({ error: "Validation failed" }, { status: 400 });
      }
    }

    // 4. Process the notification
    const orderId = postData.m_payment_id;
    const paymentStatus = postData.payment_status;
    const amountGross = parseFloat(postData.amount_gross || "0");
    const pfPaymentId = postData.pf_payment_id;

    if (!orderId) {
      return NextResponse.json({ error: "Missing order ID" }, { status: 400 });
    }

    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) {
      console.error(`PayFast ITN: Order ${orderId} not found`);
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // 5. Verify the amount matches
    if (Math.abs(amountGross - order.total) > 0.01) {
      console.error(
        `PayFast ITN: Amount mismatch. Expected ${order.total}, got ${amountGross}`
      );
      return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
    }

    // 6. Update order status based on payment outcome
    let newStatus: string;
    if (paymentStatus === "COMPLETE") {
      newStatus = "paid";
    } else if (paymentStatus === "CANCELLED") {
      newStatus = "cancelled";
    } else {
      newStatus = "payment_failed";
    }

    await prisma.order.update({
      where: { id: orderId },
      data: { status: newStatus },
    });

    console.log(
      `PayFast ITN: Order ${orderId} updated to ${newStatus} (PF ID: ${pfPaymentId})`
    );

    return new NextResponse("OK", { status: 200 });
  } catch (error) {
    console.error("PayFast ITN error:", error);
    return new NextResponse("Server Error", { status: 500 });
  }
}
