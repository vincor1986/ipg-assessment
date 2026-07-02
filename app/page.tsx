'use client';

import { useMemo, useState } from 'react';

import LoadingIndicator from '@/components/ui/LoadingIndicator';

const BASE_PRICE = 99;

export default function CheckoutPage() {
  const [jobTitle, setJobTitle] = useState('');
  const [email, setEmail] = useState('');
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("monthly");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const billingPrice = useMemo(() => billingPeriod === 'monthly' ? `${BASE_PRICE}` : `${BASE_PRICE * 10}`, [billingPeriod]);

  const handleCheckout = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobTitle, email, billingPeriod }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? 'Something went wrong. Please try again.');
        // Clear error after 5 seconds
        setTimeout(() => setError(null), 5000); 
        setIsLoading(false);
        return;
      }

      const { url } = await res.json();
      window.location.href = url;
    } catch {
      setError('Unable to connect. Please check your connection and try again.');
      // Clear error after 5 seconds
      setTimeout(() => setError(null), 5000); 
      setIsLoading(false);
    }
  };

  const billingDescription = useMemo(() => billingPeriod === "monthly" ? `£${billingPrice} · one-time · listed for 30 days` : `£${billingPrice} · one-time · listed for one year`, [billingPeriod, billingPrice]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="relative bg-white rounded-xl shadow-sm border border-gray-200 p-8 w-full max-w-md overflow-hidden">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Post a Job</h1>
        </div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration
            </label>
        {/* Billing period selector */}
        {/* AI-assisted */}
        <div className="relative flex bg-gray-100 rounded-lg p-1 mb-6">
          <div
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-md shadow-sm border border-gray-200 transition-transform duration-200 ease-out ${
              billingPeriod === "annual" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <button
            type="button"
            onClick={() => setBillingPeriod("monthly")}
            className={`relative z-10 flex-1 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 ${
              billingPeriod === "annual"
                ? "text-gray-500 hover:text-gray-700"
                : "text-gray-900"
            }`}
          >
            30 days
          </button>
          <button
            type="button"
            onClick={() => setBillingPeriod("annual")}
            className={`relative z-10 flex-1 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 ${
              billingPeriod === "annual"
                ? "text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            One year
          </button>
        </div>
        {/* End of AI Assistance */}

          <div className="mb-6 text-center text-sm font-medium text-gray-700">
            {billingDescription}
          </div>
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Title
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Senior React Developer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@company.com"
            />
          </div>
        </div>

        <button
          data-testid="checkout-button"
          onClick={handleCheckout}
          disabled={isLoading || !jobTitle.trim() || !email.trim()}
          className="mt-6 w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing…
            </>
          ) : (
            `Checkout — £${billingPrice}.00`
          )}
        </button>

        <LoadingIndicator loading={isLoading} />
      </div>
    </main>
  );
}
