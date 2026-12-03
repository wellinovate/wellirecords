import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AdminSubscription,
  SubscriptionState,
  listSubscriptions,
  priceForMonthsKobo,
  withVatKobo,
  VAT_PERCENT,
  recordSubscriptionPayment,
} from "@/shared/api/adminSubscriptionApi";

const naira = (kobo: number) => `₦${(kobo / 100).toLocaleString("en-NG")}`;
const day = (v: string | null) =>
  v ? new Date(v).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" }) : "-";

const STATE_STYLE: Record<SubscriptionState, { color: string; bg: string; label: string }> = {
  active: { color: "#10b981", bg: "rgba(16,185,129,0.1)", label: "Active" },
  grace: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)", label: "Grace" },
  suspended: { color: "#ef4444", bg: "rgba(239,68,68,0.1)", label: "Suspended" },
  none: { color: "#6b7280", bg: "rgba(107,114,128,0.1)", label: "Exempt" },
};

type Filter = "all" | SubscriptionState;

const errorText = (e: any) => e?.response?.data?.message || e?.message || "Something went wrong.";

export function ProviderSubscriptionsPage() {
  const [rows, setRows] = useState<AdminSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [target, setTarget] = useState<AdminSubscription | null>(null);
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setRows(await listSubscriptions());
    } catch (e) {
      setError(errorText(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length, active: 0, grace: 0, suspended: 0, none: 0 };
    rows.forEach((r) => { c[r.state] = (c[r.state] || 0) + 1; });
    return c;
  }, [rows]);

  const shown = useMemo(() => {
    const list = filter === "all" ? rows : rows.filter((r) => r.state === filter);
    const order: Record<string, number> = { suspended: 0, grace: 1, active: 2, none: 3 };
    return [...list].sort((a, b) => order[a.state] - order[b.state] || (a.organizationName || "").localeCompare(b.organizationName || ""));
  }, [rows, filter]);

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-black" style={{ color: "#e5e7eb" }}>Provider subscriptions</h1>
        <p className="text-sm mt-1" style={{ color: "#6b7280" }}>
          Record a bank transfer against a facility. Payment account: Wellinovate Ltd, UBA, 1031330940.
        </p>
      </div>

      {notice && (
        <div className="rounded-xl px-4 py-3 text-sm" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}>
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-xl px-4 py-3 text-sm" style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}>
          {error}
        </div>
      )}

      <div className="flex gap-1 p-1 rounded-xl w-fit flex-wrap" style={{ background: "#111827" }}>
        {(["all", "suspended", "grace", "active"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all"
            style={{
              background: filter === f ? "rgba(245,158,11,0.15)" : "transparent",
              color: filter === f ? "#f59e0b" : "#6b7280",
            }}
          >
            {f} ({counts[f] ?? 0})
          </button>
        ))}
      </div>

      <div className="rounded-2xl overflow-x-auto" style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.06)" }}>
        <table className="w-full text-left text-sm" style={{ color: "#e5e7eb" }}>
          <thead>
            <tr style={{ color: "#6b7280" }} className="text-xs uppercase tracking-wider">
              <th className="px-4 py-3">Facility</th>
              <th className="px-4 py-3">Plan</th>
              <th className="px-4 py-3">State</th>
              <th className="px-4 py-3">Paid until</th>
              <th className="px-4 py-3">Grace ends</th>
              <th className="px-4 py-3">Last payment</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={7} className="px-4 py-6" style={{ color: "#6b7280" }}>Loading...</td></tr>
            )}
            {!loading && !shown.length && (
              <tr><td colSpan={7} className="px-4 py-6" style={{ color: "#6b7280" }}>No subscriptions in this view.</td></tr>
            )}
            {shown.map((r) => {
              const s = STATE_STYLE[r.state] ?? STATE_STYLE.none;
              const last = r.payments?.length ? r.payments[r.payments.length - 1] : null;
              return (
                <tr key={r._id} style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="px-4 py-3 font-semibold">{r.organizationName || r.organizationId}</td>
                  <td className="px-4 py-3">{r.plan}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-md text-xs font-bold" style={{ color: s.color, background: s.bg }}>{s.label}</span>
                    {r.daysLeft !== null && r.state !== "suspended" && (
                      <span className="ml-2 text-xs" style={{ color: "#6b7280" }}>{r.daysLeft} d left</span>
                    )}
                  </td>
                  <td className="px-4 py-3">{day(r.periodEnd)}</td>
                  <td className="px-4 py-3">{r.state === "none" ? "-" : day(r.graceEndsAt)}</td>
                  <td className="px-4 py-3">
                    {last ? `${naira(last.amountKobo)} on ${day(last.paidAt)}` : "None yet"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => { setNotice(""); setTarget(r); }}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold"
                      style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}
                    >
                      Record payment
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {target && (
        <RecordPaymentModal
          sub={target}
          onClose={() => setTarget(null)}
          onDone={(message) => { setTarget(null); setNotice(message); load(); }}
        />
      )}
    </div>
  );
}

function RecordPaymentModal({
  sub,
  onClose,
  onDone,
}: {
  sub: AdminSubscription;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const [months, setMonths] = useState(1);
  const [reference, setReference] = useState("");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const expected = priceForMonthsKobo(sub.amountKobo, months);
  const amounts = expected === null ? null : withVatKobo(expected);
  const valid = expected !== null && reference.trim().length >= 3;

  const submit = async () => {
    if (!valid) return;
    setSaving(true);
    setErr("");
    try {
      const out = await recordSubscriptionPayment(sub.organizationId, { months, reference: reference.trim() });
      const name = sub.organizationName || "The facility";
      if (out.duplicate) onDone(`That reference was already recorded for ${name}. Nothing changed.`);
      else onDone(`Payment recorded for ${name}. Paid until ${day(out.data.periodEnd)}.${out.resumed ? " The account is active again." : ""}`);
    } catch (e) {
      setErr(errorText(e));
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    background: "#0b1220", border: "1px solid rgba(255,255,255,0.1)", color: "#e5e7eb",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)" }} onClick={onClose}>
      <div
        className="w-full max-w-md rounded-2xl p-6 space-y-4"
        style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.08)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h2 className="text-lg font-black" style={{ color: "#e5e7eb" }}>Record payment</h2>
          <p className="text-sm" style={{ color: "#6b7280" }}>{sub.organizationName || sub.organizationId} · {sub.plan}</p>
        </div>

        <div className="flex gap-2">
          {[1, 12].map((m) => (
            <button
              key={m}
              onClick={() => setMonths(m)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold"
              style={{
                background: months === m ? "rgba(245,158,11,0.15)" : "#0b1220",
                color: months === m ? "#f59e0b" : "#6b7280",
              }}
            >
              {m === 1 ? "1 month" : "12 months (yearly)"}
            </button>
          ))}
        </div>

        <label className="block text-xs font-bold" style={{ color: "#9ca3af" }}>
          Months paid (1 to 36)
          <input
            type="number" min={1} max={36} value={months}
            onChange={(e) => setMonths(Math.round(Number(e.target.value)))}
            className="mt-1 w-full rounded-lg px-3 py-2 text-sm" style={inputStyle}
          />
        </label>

        <label className="block text-xs font-bold" style={{ color: "#9ca3af" }}>
          Transfer reference
          <input
            type="text" value={reference} placeholder="Bank reference or session ID"
            onChange={(e) => setReference(e.target.value)}
            className="mt-1 w-full rounded-lg px-3 py-2 text-sm" style={inputStyle}
          />
        </label>

        <div className="text-sm" style={{ color: "#9ca3af" }}>
          Amount due for {months} {months === 1 ? "month" : "months"}:{" "}
          <span className="font-bold" style={{ color: "#e5e7eb" }}>{amounts ? naira(amounts.total) : "-"}</span>
          <div className="text-xs mt-1" style={{ color: "#6b7280" }}>
            {amounts ? `${naira(amounts.subtotal)} + VAT ${VAT_PERCENT}% ${naira(amounts.vat)}. ` : ""}Check the transfer matches this total before you record it. If the reference contains the invoice number, that invoice is marked paid.
          </div>
        </div>

        {err && <div className="text-sm" style={{ color: "#ef4444" }}>{err}</div>}

        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-bold" style={{ color: "#9ca3af" }}>Cancel</button>
          <button
            onClick={submit} disabled={!valid || saving}
            className="px-4 py-2 rounded-lg text-sm font-bold"
            style={{ background: valid && !saving ? "#f59e0b" : "#374151", color: valid && !saving ? "#000" : "#9ca3af" }}
          >
            {saving ? "Recording..." : "Record payment"}
          </button>
        </div>
      </div>
    </div>
  );
}
