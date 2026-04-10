"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const statuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  shipped: "bg-purple-50 text-purple-700 border-purple-200",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

export function OrderStatusFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("status") ?? "all";

  function handleChange(status: string) {
    const rows = document.querySelectorAll<HTMLTableRowElement>(
      "tbody tr[data-status]",
    );

    rows.forEach((row) => {
      if (status === "all" || row.dataset.status === status) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  }

  return (
    <select
      defaultValue={current}
      onChange={(e) => handleChange(e.target.value)}
      className="rounded-lg border border-brand-gray-300 px-3 py-2 text-sm text-brand-gray-700 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
    >
      <option value="all">All Statuses</option>
      {statuses.map((s) => (
        <option key={s} value={s} className="capitalize">
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </option>
      ))}
    </select>
  );
}

export function OrderStatusUpdater({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [updating, setUpdating] = useState(false);

  async function handleChange(newStatus: string) {
    if (newStatus === currentStatus) return;
    setUpdating(true);

    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed to update status");
        return;
      }

      router.refresh();
    } catch {
      alert("Failed to update status");
    } finally {
      setUpdating(false);
    }
  }

  return (
    <select
      value={currentStatus}
      onChange={(e) => handleChange(e.target.value)}
      disabled={updating}
      className={`rounded-full border px-2.5 py-1 text-xs font-medium capitalize focus:outline-none disabled:opacity-50 ${statusStyles[currentStatus] ?? "bg-brand-gray-100 text-brand-gray-600 border-brand-gray-200"}`}
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </option>
      ))}
    </select>
  );
}
