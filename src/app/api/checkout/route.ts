import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { buildPayfastPayload, payfastConfig } from "@/lib/payfast";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      province,
      postalCode,
      payment,
      items,
    } = body as {
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      address: string;
      city: string;
      province: string;
      postalCode: string;
      payment: "payfast_cc" | "payfast_eft" | "cash";
      items: { productId: string; quantity: number }[];
    };

    if (!firstName || !lastName || !email || !items?.length) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const productIds = items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (products.length !== productIds.length) {
      return NextResponse.json(
        { error: "One or more products not found" },
        { status: 400 }
      );
    }

    let subtotal = 0;
    const orderItems = items.map((item) => {
      const product = products.find((p) => p.id === item.productId)!;
      const lineTotal = product.price * item.quantity;
      subtotal += lineTotal;
      return {
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: item.quantity,
      };
    });

    const delivery = subtotal >= 2000 ? 0 : 150;
    const total = subtotal + delivery;

    const isPaying = payment === "payfast_cc" || payment === "payfast_eft";

    const order = await prisma.order.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        province,
        postalCode,
        payment,
        subtotal,
        delivery,
        total,
        status: isPaying ? "pending_payment" : "pending",
        items: { create: orderItems },
      },
      include: { items: true },
    });

    if (isPaying) {
      const origin = new URL(request.url).origin;
      const itemName =
        orderItems.length === 1
          ? orderItems[0].productName
          : `TechieWise Order (${orderItems.length} items)`;

      const payfastData = buildPayfastPayload({
        orderId: order.id,
        amount: total,
        itemName,
        firstName,
        lastName,
        email,
        phone,
        baseUrl: origin,
      });

      return NextResponse.json({
        orderId: order.id,
        payment: "payfast",
        payfast: {
          processUrl: payfastConfig.processUrl,
          data: payfastData,
        },
      });
    }

    return NextResponse.json({
      orderId: order.id,
      payment: "cash",
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to process checkout" },
      { status: 500 }
    );
  }
}
