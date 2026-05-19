'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-sage-200 bg-sage-50 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-sage-600" />
        <h3 className="mt-4 font-serif text-xl text-ink-900">
          Thank you — we&apos;ve received your message.
        </h3>
        <p className="mt-2 text-sm text-ink-500">
          Our investor relations team will respond within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Email address" name="email" type="email" required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone (with country code)" name="phone" required />
        <Field label="City" name="city" />
      </div>
      <Select label="I am interested in" name="interest">
        <option value="">Select an option</option>
        <option>A specific current offering</option>
        <option>The Aura Strategic Income Fund</option>
        <option>A site visit to Kasauli</option>
        <option>NRI investor consultation</option>
        <option>General enquiry</option>
      </Select>
      <TextArea label="How can we help?" name="message" rows={4} />

      <p className="text-xs text-ink-400">
        By submitting this form you agree to be contacted by Aura Landmark
        regarding your enquiry and you accept our{' '}
        <a href="/privacy" className="underline hover:text-ink-700">
          Privacy Policy
        </a>
        .
      </p>

      <Button type="submit" variant="dark" size="lg" disabled={loading} showArrow>
        {loading ? 'Sending…' : 'Submit enquiry'}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wider text-ink-500">
        {label}
        {required && <span className="text-gold-500"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 block w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-colors focus:border-sage-500 focus:ring-2 focus:ring-sage-100"
      />
    </label>
  );
}

function Select({
  label,
  name,
  children
}: {
  label: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wider text-ink-500">
        {label}
      </span>
      <select
        name={name}
        defaultValue=""
        className="mt-2 block w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-colors focus:border-sage-500 focus:ring-2 focus:ring-sage-100"
      >
        {children}
      </select>
    </label>
  );
}

function TextArea({
  label,
  name,
  rows
}: {
  label: string;
  name: string;
  rows: number;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wider text-ink-500">
        {label}
      </span>
      <textarea
        name={name}
        rows={rows}
        className="mt-2 block w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-colors focus:border-sage-500 focus:ring-2 focus:ring-sage-100"
      />
    </label>
  );
}
