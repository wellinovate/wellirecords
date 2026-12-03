import { api } from "@/shared/lib/api";
import { apiUrl } from "@/shared/api/authApi";
import Cookies from "js-cookie";

export type SubscriptionState = "none" | "active" | "grace" | "suspended";

export interface SubscriptionPayment {
  reference: string;
  amountKobo: number;
  months: number;
  source: string;
  recordedBy?: string;
  paidAt: string;
  periodEndAfter: string;
}

export interface AdminSubscription {
  _id: string;
  organizationId: string;
  organizationName: string;
  plan: string;
  planKey: string;
  amountKobo: number; // monthly price
  state: SubscriptionState;
  periodEnd: string | null;
  graceEndsAt: string | null;
  daysLeft: number | null;
  exempt: boolean;
  payments: SubscriptionPayment[];
}

export interface RecordedPayment {
  duplicate: boolean;
  resumed: boolean;
  data: AdminSubscription;
}

const authHeaders = () => ({ headers: { Authorization: `Bearer ${Cookies.get("accessToken")}` } });

export async function listSubscriptions(): Promise<AdminSubscription[]> {
  const { data } = await api.get(`${apiUrl}/api/v1/subscriptions`, authHeaders());
  return data.data;
}

export async function recordSubscriptionPayment(
  organizationId: string,
  body: { months: number; reference: string },
): Promise<RecordedPayment> {
  const { data } = await api.post(`${apiUrl}/api/v1/subscriptions/${organizationId}/payments`, body, authHeaders());
  return { duplicate: Boolean(data.duplicate), resumed: Boolean(data.resumed), data: data.data };
}

/** Same rule as the backend: whole years at ten times the monthly price, the rest monthly. */
export function priceForMonthsKobo(monthlyKobo: number, months: number): number | null {
  if (!Number.isInteger(months) || months < 1 || months > 36) return null;
  return Math.floor(months / 12) * monthlyKobo * 10 + (months % 12) * monthlyKobo;
}

/** VAT rate on subscription invoices, in percent. Same as the backend default. */
export const VAT_PERCENT = 7.5;

/** Price, VAT and total in kobo. VAT is rounded to the nearest kobo, as on the invoice. */
export function withVatKobo(subtotalKobo: number): { subtotal: number; vat: number; total: number } {
  const vat = Math.round((subtotalKobo * VAT_PERCENT * 100) / 10000);
  return { subtotal: subtotalKobo, vat, total: subtotalKobo + vat };
}
