import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");
    const deals = searchParams.get("deals");
    const isNew = searchParams.get("new");

    const where: Record<string, unknown> = {};

    if (category) {
      where.category = { slug: category };
    }
    if (featured === "true") {
      where.featured = true;
    }
    if (deals === "true") {
      where.dealOfDay = true;
    }
    if (isNew === "true") {
      where.newArrival = true;
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const product = await prisma.product.create({
      data: {
        slug: body.slug,
        name: body.name,
        description: body.description,
        longDescription: body.longDescription,
        price: body.price,
        originalPrice: body.originalPrice,
        image: body.image,
        categoryId: body.categoryId,
        rating: body.rating ?? 0,
        reviewCount: body.reviewCount ?? 0,
        inStock: body.inStock ?? true,
        condition: body.condition ?? "new",
        specs: body.specs,
        featured: body.featured ?? false,
        newArrival: body.newArrival ?? false,
        dealOfDay: body.dealOfDay ?? false,
      },
      include: { category: true },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Failed to create product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 },
    );
  }
}
