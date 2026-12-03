import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import Icon from "../../components/Icon";

const STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];

const PAYMENT_STYLES = {
  paid: "bg-green-50 text-green-700 border-green-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  failed: "bg-red-50 text-red-700 border-red-200",
  refunded: "bg-ink-100 text-ink-700 border-ink-900/15",
};

function OrderCard({
  order,
  onStatusChange,
  onRecheck,
  rechecking,
  onRefund,
  refunding,
  onRefreshShipping,
  refreshingShipping,
  onDelete,
  deleting,
}) {
  const [expanded, setExpanded] = useState(false);
  const shortId = order._id.slice(-8).toUpperCase();

  return (
    <div className="bg-white rounded-2xl border border-ink-900/10 overflow-hidden">
      <div className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-ink-950">{order.user?.name || "Unknown customer"}</p>
          <p className="text-xs text-ink-700/60">{order.user?.phone}</p>
          <p className="text-xs text-ink-700/60 mt-1">
            Order #{shortId} ·{" "}
            {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm font-semibold text-ink-950">₹{order.totalAmount.toLocaleString("en-IN")}</span>
          <select
            value={order.status}
            onChange={(e) => onStatusChange(order._id, e.target.value)}
            className="text-xs font-medium rounded-full border border-ink-900/15 px-2.5 py-1.5 bg-cream-50"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            onClick={() => onDelete(order._id)}
            disabled={deleting === order._id}
            className="text-xs font-semibold text-ink-700/40 hover:text-red-600 disabled:opacity-50"
          >
            {deleting === order._id ? "..." : "Delete"}
          </button>
        </div>
      </div>

      <div className="px-5 pb-4 grid sm:grid-cols-2 gap-3">
        <div className="bg-cream-50 rounded-xl p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-700/50 mb-1.5">Payment</p>
          <span
            className={`inline-block text-xs font-semibold capitalize px-2.5 py-1 rounded-full border ${
              PAYMENT_STYLES[order.paymentStatus] || PAYMENT_STYLES.pending
            }`}
          >
            {order.paymentStatus}
          </span>
          {order.refund?.status && order.refund.status !== "none" && (
            <p className="text-xs text-ink-700/70 mt-1.5 capitalize">
              Refund {order.refund.status}
              {order.refund.amount ? ` — ₹${order.refund.amount.toLocaleString("en-IN")}` : ""}
            </p>
          )}
          <div className="flex gap-3 mt-2">
            {order.paymentStatus === "pending" && order.paymentMethod === "razorpay" && (
              <button
                onClick={() => onRecheck(order._id)}
                disabled={rechecking === order._id}
                className="text-xs font-semibold text-gold-600 hover:text-gold-700 disabled:opacity-50"
              >
                {rechecking === order._id ? "Checking..." : "Recheck Payment"}
              </button>
            )}
            {order.paymentStatus === "paid" && (!order.refund || order.refund.status === "none" || order.refund.status === "failed") && (
              <button
                onClick={() => onRefund(order._id)}
                disabled={refunding === order._id}
                className="text-xs font-semibold text-red-600 hover:text-red-700 disabled:opacity-50"
              >
                {refunding === order._id ? "Refunding..." : "Refund"}
              </button>
            )}
          </div>
        </div>

        <div className="bg-cream-50 rounded-xl p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-700/50 mb-1.5">Shipping</p>
          {order.paymentStatus === "paid" ? (
            <>
              {order.shiprocket?.shipmentId ? (
                <>
                  <span className="text-xs font-semibold text-ink-900">{order.shiprocket.status || "NEW"}</span>
                  {order.shiprocket.awbCode && <p className="text-xs text-ink-700/70">AWB {order.shiprocket.awbCode}</p>}
                </>
              ) : order.shiprocket?.error ? (
                <p className="text-xs text-red-600">{order.shiprocket.error}</p>
              ) : (
                <span className="text-xs text-ink-700/50">Not pushed yet</span>
              )}
              <button
                onClick={() => onRefreshShipping(order._id)}
                disabled={refreshingShipping === order._id}
                className="block mt-1.5 text-xs font-semibold text-gold-600 hover:text-gold-700 disabled:opacity-50"
              >
                {refreshingShipping === order._id ? "Checking..." : order.shiprocket?.shipmentId ? "Refresh" : "Push to Shiprocket"}
              </button>
            </>
          ) : (
            <span className="text-xs text-ink-700/40">Awaiting payment</span>
          )}
        </div>
      </div>

      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-2.5 border-t border-ink-900/10 text-xs font-semibold text-ink-700 hover:bg-cream-50 transition-colors"
      >
        {expanded ? "Hide items & address" : "View items & address"}
        <Icon name="chevron-down" size={14} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-1 border-t border-ink-900/10 grid sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-semibold text-ink-900 mb-2 uppercase tracking-wide">Items</p>
            <div className="space-y-1.5">
              {order.items.map((item) => (
                <div key={item.product} className="flex justify-between text-sm text-ink-700">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-900 mb-2 uppercase tracking-wide">Shipping Address</p>
            <p className="text-sm text-ink-700 leading-relaxed">
              {order.shippingAddress.line1}
              {order.shippingAddress.line2 ? `, ${order.shippingAddress.line2}` : ""}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pincode}
              <br />
              Phone: {order.shippingAddress.phone}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminOrders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [rechecking, setRechecking] = useState(null);
  const [refunding, setRefunding] = useState(null);
  const [refreshingShipping, setRefreshingShipping] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const load = () => {
    api
      .get("/orders/admin/all")
      .then((d) => setOrders(d.orders))
      .catch((err) => setError(err.message));
  };

  useEffect(load, []);

  const handleStatusChange = async (id, status) => {
    const prev = orders;
    setOrders((os) => os.map((o) => (o._id === id ? { ...o, status } : o)));
    try {
      await api.patch(`/orders/admin/${id}/status`, { status });
    } catch (err) {
      setOrders(prev);
      setError(err.message);
    }
  };

  const handleRecheck = async (id) => {
    setRechecking(id);
    setError("");
    try {
      const { order } = await api.get(`/orders/${id}/reconcile`);
      setOrders((os) => os.map((o) => (o._id === id ? order : o)));
    } catch (err) {
      setError(err.message);
    } finally {
      setRechecking(null);
    }
  };

  const handleRefund = async (id) => {
    if (!window.confirm("Refund this order's full payment? This cannot be undone.")) return;
    setRefunding(id);
    setError("");
    try {
      const { order } = await api.post(`/orders/admin/${id}/refund`, {});
      setOrders((os) => os.map((o) => (o._id === id ? order : o)));
    } catch (err) {
      setError(err.message);
    } finally {
      setRefunding(null);
    }
  };

  const handleRefreshShipping = async (id) => {
    setRefreshingShipping(id);
    setError("");
    try {
      const { order } = await api.get(`/orders/${id}/shipping`);
      setOrders((os) => os.map((o) => (o._id === id ? order : o)));
    } catch (err) {
      setError(err.message);
    } finally {
      setRefreshingShipping(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this order? This is meant for test/mistaken orders, not real customer cancellations — it cannot be undone.")) return;
    setDeleting(id);
    setError("");
    try {
      await api.delete(`/orders/admin/${id}`);
      setOrders((os) => os.filter((o) => o._id !== id));
    } catch (err) {
      setError(err.message);
      setDeleting(null);
    }
  };

  return (
    <div className="p-8 sm:p-10">
      <h1 className="font-display font-semibold text-2xl text-ink-950 mb-1">Orders</h1>
      <p className="text-sm text-ink-700 mb-8">All customer orders placed on the storefront.</p>

      {error && <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}

      {!orders ? (
        <p className="text-sm text-ink-700/70">Loading...</p>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-ink-900/10 p-10 text-center">
          <p className="text-ink-700">No orders yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <OrderCard
              key={o._id}
              order={o}
              onStatusChange={handleStatusChange}
              onRecheck={handleRecheck}
              rechecking={rechecking}
              onRefund={handleRefund}
              refunding={refunding}
              onRefreshShipping={handleRefreshShipping}
              refreshingShipping={refreshingShipping}
              onDelete={handleDelete}
              deleting={deleting}
            />
          ))}
        </div>
      )}
    </div>
  );
}
