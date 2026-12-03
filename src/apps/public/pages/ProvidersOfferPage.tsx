import { useEffect } from "react";
import { Link } from "react-router-dom";
import { welliIcon } from "@/assets";

const PRICES = [
  { type: "Lab or diagnostic center", monthly: "30,000", yearly: "300,000" },
  { type: "Pharmacy", monthly: "30,000", yearly: "300,000" },
  { type: "Hospital", monthly: "50,000", yearly: "500,000" },
];

const FEATURES = [
  {
    title: "Walk-in registration",
    body: "A new patient is registered at the counter with their state of residence and gets a WelliID. The patient approves access with a one-time code sent to their phone.",
  },
  {
    title: "Claim",
    body: "The patient later claims the record from their own phone with a code, and sets a password.",
  },
  {
    title: "Lab workflow",
    body: "An order moves from request through collection, processing and quality control to a released result. A second person approves each result before release. A lab with one approver records the self-approval openly.",
  },
  {
    title: "Result release",
    body: "A released result appears on the patient's record. The patient gets an in-app notice and an SMS.",
  },
  {
    title: "Pharmacy",
    body: "A dispensed medication is added to the patient's record. The patient gets an in-app notice and an SMS that names no drug.",
  },
];

const PAY_STEPS = [
  "The provider receives an invoice by email when the account is approved and again when a paid period ends. It shows the price, 7.5% VAT and the total. The provider transfers the total to Wellinovate Ltd, UBA, account number 1031330940, and quotes the invoice number.",
  "The provider sends the receipt of payment to inquiry@wellinovate.com or on WhatsApp to 09062002094. A Wellinovate admin confirms the transfer and records the payment against the facility.",
  "The paid period starts from that record. A monthly payment covers one month. A yearly payment covers twelve.",
  "There is no free trial. The first payment is due when the account is approved, and the facility has 3 to 5 days of grace from then. After each paid period ends, the same grace applies. After grace, the account is suspended until the next payment is recorded.",
];

const LIMITS = [
  "No lab or pharmacy outside our own testing uses this yet.",
  "Results reaching the mobile app has been checked at the server. Nobody has looked at the result on a phone screen.",
  "Free-text results carry no normal or abnormal flag. Only structured tests with reference ranges do.",
  "SMS may not reach numbers on Nigeria's do-not-disturb list. A login code sent to one such number did not arrive in testing.",
];

export function ProvidersOfferPage() {
  useEffect(() => {
    document.title = "WelliRecord for labs and pharmacies";
    const desc = document.querySelector('meta[name="description"]');
    desc?.setAttribute(
      "content",
      "WelliRecord for labs, diagnostic centers and pharmacies. Register walk-in patients, release results and record dispensing on one patient record. Pricing from ₦30,000 a month.",
    );
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={welliIcon} alt="WelliRecord" className="h-8 w-8 object-contain" />
            <span className="font-black text-[#1e3a8a] text-base" style={{ letterSpacing: "-0.02em" }}>
              Welli<span className="font-normal">Record</span>™
            </span>
          </Link>
          <Link to="/" className="text-sm font-semibold text-[#1e3a8a] hover:underline">← Back to Home</Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1e3a8a] mb-3">For providers</p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl mb-4">
          WelliRecord for labs and pharmacies
        </h1>
        <p className="text-slate-600 leading-8 mb-12">
          A lab or pharmacy can run on WelliRecord without a hospital system. Each one writes to the
          patient's record, which the patient also sees in the WelliRecord mobile app.
        </p>

        <div className="space-y-12">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">The problem</h2>
            <p className="text-slate-600 leading-8">
              A patient's results, prescriptions and visit notes sit in separate places, and the
              providers cannot see each other's records. A lab holds the results it produced. A
              pharmacy holds what it dispensed. A hospital holds its own notes. The patient carries
              paper, phone photos and memory between them.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">What it costs the provider</h2>
            <p className="text-slate-600 leading-8 mb-2">
              Every provider that works in isolation pays for it in time and risk.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 leading-8">
              <li>A lab registers the same patient again at each visit and cannot confirm who they are.</li>
              <li>Results leave as paper or a phone photo, with no record that the patient received them.</li>
              <li>A pharmacy dispenses without knowing what the patient already takes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">What WelliRecord does</h2>
            <p className="text-slate-600 leading-8 mb-4">
              Each provider type gets its own product. All of them write to one patient record.
            </p>
            <dl className="space-y-4">
              {FEATURES.map((f) => (
                <div key={f.title}>
                  <dt className="text-base font-semibold text-slate-900">{f.title}</dt>
                  <dd className="text-slate-600 leading-8">{f.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">Pricing</h2>
            <p className="text-slate-600 leading-8 mb-4">
              Prices are per facility and exclude VAT. VAT at 7.5% is added on the invoice. Patients pay nothing.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-4 font-semibold">Provider type</th>
                    <th className="py-2 pr-4 font-semibold">Monthly (₦)</th>
                    <th className="py-2 font-semibold">Yearly (₦)</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICES.map((p) => (
                    <tr key={p.type} className="border-b border-slate-100">
                      <td className="py-3 pr-4 text-slate-900">{p.type}</td>
                      <td className="py-3 pr-4 text-slate-700">{p.monthly}</td>
                      <td className="py-3 text-slate-700">{p.yearly}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-600 leading-8 mt-4">
              The yearly price is ten times the monthly price, so a year costs two months less.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">How a provider pays</h2>
            <p className="text-slate-600 leading-8 mb-2">
              Payment is by bank transfer. There is no online checkout.
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-slate-600 leading-8">
              {PAY_STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">What is not claimed yet</h2>
            <p className="text-slate-600 leading-8 mb-2">These limits apply today.</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 leading-8">
              {LIMITS.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">Get started</h2>
            <p className="text-slate-600 leading-8 mb-4">
              Create a provider account, or write to us with questions.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/auth/provider/signup"
                className="rounded-lg bg-[#1e3a8a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172e6e]"
              >
                Create provider account
              </Link>
              <a href="mailto:inquiry@wellirecord.com" className="text-sm font-semibold text-[#1e3a8a] hover:underline">
                inquiry@wellirecord.com
              </a>
              <a href="tel:+2348053355504" className="text-sm font-semibold text-[#1e3a8a] hover:underline">
                +234 805 335 5504
              </a>
            </div>
            <p className="text-slate-600 leading-8 mt-4">
              Customer care line:{" "}
              <a href="tel:+2349062002094" className="font-semibold text-[#1e3a8a] hover:underline">
                09062002094
              </a>
              . It is also on{" "}
              <a href="https://wa.me/2349062002094" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1e3a8a] hover:underline">
                WhatsApp
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} WelliRecord Ltd ·{" "}
        <Link to="/privacy" className="hover:underline">Privacy Policy</Link>{" "}·{" "}
        <Link to="/terms" className="hover:underline">Terms of Service</Link>
      </footer>
    </div>
  );
}
