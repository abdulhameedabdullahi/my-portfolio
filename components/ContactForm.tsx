"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions/contact";

const initial: ContactState = { success: false, error: null };

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendContact, initial);

  if (state.success) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-accent/30 bg-accent-soft p-10 text-center">
        <span className="font-mono text-2xl">✓</span>
        <p className="font-serif-display text-xl font-medium">Message sent!</p>
        <p className="text-sm text-muted">I&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-medium text-muted">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg placeholder:text-faint transition-colors focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs font-medium text-muted">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg placeholder:text-faint transition-colors focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-xs font-medium text-muted">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          placeholder="Tell me about your project, ask a question, or just say hi…"
          className="w-full resize-none rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg placeholder:text-faint transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      {state.error && (
        <p className="text-sm text-red-500 dark:text-red-400">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-all hover:scale-[1.02] hover:shadow-[0_8px_30px_var(--glow)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Sending…" : "Send message"}
        <Send
          size={14}
          className="transition-transform group-hover:translate-x-0.5 group-disabled:translate-x-0"
        />
      </button>
    </form>
  );
}
