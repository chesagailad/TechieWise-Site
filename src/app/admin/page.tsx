import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import {
  Package,
  FolderTree,
  ShoppingCart,
  DollarSign,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const [productCount, categoryCount, orderCount, revenueResult, recentOrders] =
    await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.order.count(),
      prisma.order.aggregate({ _sum: { total: true } }),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { items: true },
      }),
    ]);

  const totalRevenue = revenueResult._sum.total ?? 0;

  const stats = [
    {
      label: "Total Products",
      value: productCount,
      icon: Package,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Categories",
      value: categoryCount,
      icon: FolderTree,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Total Orders",
      value: orderCount,
      icon: ShoppingCart,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Revenue",
      value: formatPrice(totalRevenue),
      icon: DollarSign,
      color: "bg-brand-orange/10 text-brand-orange-dark",
    },
  ];

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-brand-gray-900">Dashboard</h2>

      {/* Stat cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-brand-gray-200 bg-white p-5"
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
              >
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-brand-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-brand-gray-900">
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="rounded-xl border border-brand-gray-200 bg-white">
        <div className="border-b border-brand-gray-200 px-6 py-4">
          <h3 className="text-lg font-semibold text-brand-gray-900">
            Recent Orders
          </h3>
        </div>

        {recentOrders.length === 0 ? (
          <div className="px-6 py-12 text-center text-brand-gray-400">
            No orders yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-gray-100 text-left text-brand-gray-500">
                  <th className="px-6 py-3 font-medium">Order ID</th>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Total</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-brand-gray-50 last:border-0"
                  >
                    <td className="px-6 py-3 font-mono text-xs text-brand-gray-600">
                      {order.id.slice(0, 8)}...
                    </td>
                    <td className="px-6 py-3 text-brand-gray-900">
                      {order.firstName} {order.lastName}
                    </td>
                    <td className="px-6 py-3 font-medium text-brand-gray-900">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-6 py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-6 py-3 text-brand-gray-500">
                      {new Date(order.createdAt).toLocaleDateString("en-ZA")}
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

function OrderStatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-yellow-50 text-yellow-700",
    confirmed: "bg-blue-50 text-blue-700",
    shipped: "bg-purple-50 text-purple-700",
    delivered: "bg-emerald-50 text-emerald-700",
    cancelled: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${styles[status] ?? "bg-brand-gray-100 text-brand-gray-600"}`}
    >
      {status}
    </span>
  );
}
