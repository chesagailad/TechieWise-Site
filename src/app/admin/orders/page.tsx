import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/utils";
import { OrderStatusFilter, OrderStatusUpdater } from "./OrderControls";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-brand-gray-900">Orders</h2>
        <OrderStatusFilter />
      </div>

      <div className="overflow-hidden rounded-xl border border-brand-gray-200 bg-white">
        {orders.length === 0 ? (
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
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Items</th>
                  <th className="px-6 py-3 font-medium">Total</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-brand-gray-50 last:border-0"
                    data-status={order.status}
                  >
                    <td className="px-6 py-3 font-mono text-xs text-brand-gray-600">
                      {order.id.slice(0, 8)}...
                    </td>
                    <td className="px-6 py-3 font-medium text-brand-gray-900">
                      {order.firstName} {order.lastName}
                    </td>
                    <td className="px-6 py-3 text-brand-gray-600">
                      {order.email}
                    </td>
                    <td className="px-6 py-3 text-brand-gray-500">
                      {order.items.length} item{order.items.length !== 1 && "s"}
                    </td>
                    <td className="px-6 py-3 font-medium text-brand-gray-900">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-6 py-3">
                      <OrderStatusUpdater
                        orderId={order.id}
                        currentStatus={order.status}
                      />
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
