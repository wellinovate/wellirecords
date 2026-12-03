import { SubscriptionPlan, Invoice } from '@/shared/types/types';

// ─── Plans ────────────────────────────────────────────────────────────────────

export const MOCK_PLANS: SubscriptionPlan[] = [
    {
        id: 'plan_patient_free', name: 'Patient Free', target: 'patient',
        priceMonthly: 0, priceAnnual: 0,
        maxSeats: 1, maxStorageGB: 1,
        features: ['Health Vault (1GB)', 'Consent Management', 'Emergency QR Card', 'Basic WelliMate AI'],
        isActive: true,
    },
    {
        id: 'plan_patient_premium', name: 'Patient Premium', target: 'patient',
        priceMonthly: 150000, priceAnnual: 1500000,  // ₦1,500 / month; ₦15,000 / year
        maxSeats: 1, maxStorageGB: 10,
        features: ['Everything in Free', 'AI Record Extraction', 'Full WelliMate AI', 'Advanced Analytics', 'Multi-Device Sync', 'Family Profiles (up to 5)', 'Priority Support'],
        isActive: true,
    },
    {
        id: 'plan_facility_laboratory', name: 'Laboratory', target: 'facility',
        priceMonthly: 3000000, priceAnnual: 30000000,  // ₦30,000 / month; ₦300,000 / year
        maxSeats: 5, maxStorageGB: 50,
        features: ['Walk-in registration', 'Lab order workflow with second-person approval', 'Result release with in-app notice and SMS'],
        isActive: true,
    },
    {
        id: 'plan_facility_pharmacy', name: 'Pharmacy', target: 'facility',
        priceMonthly: 3000000, priceAnnual: 30000000,  // ₦30,000 / month; ₦300,000 / year
        maxSeats: 5, maxStorageGB: 50,
        features: ['Walk-in registration', 'Dispensed medications added to the patient record', 'Dispense notice by in-app message and SMS'],
        isActive: true,
    },
    {
        id: 'plan_facility_hospital', name: 'Hospital', target: 'facility',
        priceMonthly: 5000000, priceAnnual: 50000000,  // ₦50,000 / month; ₦500,000 / year
        maxSeats: 25, maxStorageGB: 500,
        features: ['Patient queue', 'SOAP notes', 'Lab orders', 'E-prescriptions'],
        isActive: true,
    },
];

// ─── Invoices ─────────────────────────────────────────────────────────────────

export const MOCK_INVOICES: Invoice[] = [];

// ─── Revenue stats ────────────────────────────────────────────────────────────

export const MOCK_REVENUE = {
    mrrKobo: 0,
    arrKobo: 0,
    newSubscriptionsThisMonth: 0,
    churnedThisMonth: 0,
    planBreakdown: [] as { planName: string; count: number; revenueKobo: number }[],
};

// ─── billingApi ───────────────────────────────────────────────────────────────

export const billingApi = {
    getPlans(target?: 'patient' | 'facility'): SubscriptionPlan[] {
        if (target) return MOCK_PLANS.filter(p => p.target === target);
        return MOCK_PLANS;
    },
    getPlanById(id: string): SubscriptionPlan | undefined {
        return MOCK_PLANS.find(p => p.id === id);
    },
    getInvoices(orgId?: string, patientId?: string): Invoice[] {
        if (orgId) return MOCK_INVOICES.filter(i => i.orgId === orgId);
        if (patientId) return MOCK_INVOICES.filter(i => i.patientId === patientId);
        return MOCK_INVOICES;
    },
    getAllInvoices(): Invoice[] { return MOCK_INVOICES; },
    getRevenueSummary() { return MOCK_REVENUE; },
};
