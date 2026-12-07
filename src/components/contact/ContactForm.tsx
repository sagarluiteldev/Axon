"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[15px] bg-coal text-cream p-8">
        <span className="inline-block px-3 py-1 rounded-full bg-marigold text-coal text-[12px] font-medium">
          Brief Received
        </span>
        <h3 className="mt-4 text-h4">We will respond within one business day.</h3>
        <p className="mt-3 text-[15px] text-cream/75 leading-[160%]">
          A senior strategist will review your target channels, current telemetry setup, and growth timeline before our kickoff call.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 px-5 py-2.5 rounded-full bg-cream text-coal text-[13px] font-medium"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[15px] bg-linen p-6 sm:p-8 border border-coal/10 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12px] text-graphite mb-1.5">Full Name</label>
          <input
            required
            type="text"
            placeholder="Jordan Ellis"
            className="w-full rounded-[10px] bg-cream border border-coal/15 px-4 py-3 text-[14px] text-coal focus:outline-none focus:border-coal"
          />
        </div>
        <div>
          <label className="block text-[12px] text-graphite mb-1.5">Work Email</label>
          <input
            required
            type="email"
            placeholder="jordan@brand.com"
            className="w-full rounded-[10px] bg-cream border border-coal/15 px-4 py-3 text-[14px] text-coal focus:outline-none focus:border-coal"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12px] text-graphite mb-1.5">Company / Website</label>
          <input
            required
            type="text"
            placeholder="https://yourbrand.com"
            className="w-full rounded-[10px] bg-cream border border-coal/15 px-4 py-3 text-[14px] text-coal focus:outline-none focus:border-coal"
          />
        </div>
        <div>
          <label className="block text-[12px] text-graphite mb-1.5">Monthly Ad Spend</label>
          <select className="w-full rounded-[10px] bg-cream border border-coal/15 px-4 py-3 text-[14px] text-coal focus:outline-none focus:border-coal">
            <option>$25k to $50k / month</option>
            <option>$50k to $150k / month</option>
            <option>$150k to $500k / month</option>
            <option>$500k+ / month</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[12px] text-graphite mb-1.5">Primary Growth Goal</label>
        <textarea
          required
          rows={4}
          placeholder="Tell us about your target markets, current channels, and biggest acquisition bottleneck..."
          className="w-full rounded-[10px] bg-cream border border-coal/15 px-4 py-3 text-[14px] text-coal focus:outline-none focus:border-coal"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-marigold hover:bg-marigold/90 text-coal px-7 py-3.5 text-[14px] font-medium transition-colors"
      >
        <span>Request Growth Audit</span>
        <span>&rarr;</span>
      </button>
    </form>
  );
}
