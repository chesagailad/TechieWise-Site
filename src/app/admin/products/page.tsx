import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import { Plus } from "lucide-react";
import { DeleteProductButton } from "./DeleteProductButton";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-brand-gray-900">Products</h2>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue-light"
        >
          <Plus className="h-4 w-4" />
          New Product
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-brand-gray-200 bg-white">
        {products.length === 0 ? (
          <div className="px-6 py-12 text-center text-brand-gray-400">
            No products yet. Add your first product.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-gray-100 text-left text-brand-gray-500">
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Category</th>
                  <th className="px-6 py-3 font-medium">Price</th>
                  <th className="px-6 py-3 font-medium">Condition</th>
                  <th className="px-6 py-3 font-medium">Stock</th>
                  <th className="px-6 py-3 font-medium">Featured</th>
                  <th className="px-6 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-brand-gray-50 last:border-0"
                  >
                    <td className="px-6 py-3 font-medium text-brand-gray-900">
                      {product.name}
                    </td>
                    <td className="px-6 py-3 text-brand-gray-600">
                      {product.category.name}
                    </td>
                    <td className="px-6 py-3 font-medium text-brand-gray-900">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-6 py-3">
                      <span className="inline-block rounded-full bg-brand-gray-100 px-2.5 py-0.5 text-xs font-medium capitalize text-brand-gray-700">
                        {product.condition}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      {product.inStock ? (
                        <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                          In Stock
                        </span>
                      ) : (
                        <span className="inline-block rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700">
                          Out of Stock
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3">
                      {product.featured && (
                        <span className="inline-block rounded-full bg-brand-orange/10 px-2.5 py-0.5 text-xs font-medium text-brand-orange-dark">
                          Featured
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-brand-blue transition hover:bg-brand-blue/5"
                        >
                          Edit
                        </Link>
                        <DeleteProductButton
                          productId={product.id}
                          productName={product.name}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
