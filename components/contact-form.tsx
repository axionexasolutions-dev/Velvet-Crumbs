'use client'

import * as React from 'react'
import { useActionState } from 'react'
import { MailIcon, SparklesIcon } from 'lucide-react'

import type { ContactState } from '@/app/actions'
import { submitContact } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const initialState: ContactState = { ok: false, message: '' }

export function ContactForm({ className }: { className?: string }) {
  const [state, formAction, pending] = useActionState(submitContact, initialState)

  return (
    <div className={cn('rounded-3xl border bg-card/70 backdrop-blur', className)}>
      <div className="flex flex-col gap-2 p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <div className="grid size-10 place-items-center rounded-2xl bg-black/5">
            <MailIcon className="size-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Contact</p>
            <h3 className="text-xl font-semibold tracking-tight">
              Tell us what you’re celebrating
            </h3>
          </div>
        </div>

        <p className="text-sm leading-6 text-muted-foreground">
          Share your date, theme, servings, and any inspiration photos. We’ll reply with
          options and pricing.
        </p>
      </div>

      <form action={formAction} className="grid gap-4 border-t p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm">
            <span className="font-medium">Name</span>
            <input
              name="name"
              required
              placeholder="Your name"
              className="h-11 rounded-2xl border bg-white/70 px-4 outline-none focus-visible:ring-4 focus-visible:ring-black/10"
            />
          </label>

          <label className="grid gap-1.5 text-sm">
            <span className="font-medium">Email</span>
            <input
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="h-11 rounded-2xl border bg-white/70 px-4 outline-none focus-visible:ring-4 focus-visible:ring-black/10"
            />
          </label>
        </div>

        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">Occasion (optional)</span>
          <input
            name="occasion"
            placeholder="Birthday, wedding, corporate event…"
            className="h-11 rounded-2xl border bg-white/70 px-4 outline-none focus-visible:ring-4 focus-visible:ring-black/10"
          />
        </label>

        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">Message</span>
          <textarea
            name="message"
            required
            placeholder="Date, servings, flavors, theme, delivery location…"
            rows={5}
            className="resize-none rounded-2xl border bg-white/70 px-4 py-3 outline-none focus-visible:ring-4 focus-visible:ring-black/10"
          />
        </label>

        <div className="flex flex-col-reverse items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p
            aria-live="polite"
            className={cn(
              'text-sm',
              state.message
                ? state.ok
                  ? 'text-emerald-700'
                  : 'text-rose-700'
                : 'text-muted-foreground'
            )}
          >
            {state.message || 'Typically replies within 1 business day.'}
          </p>

          <Button
            type="submit"
            size="lg"
            className="h-11 cursor-pointer rounded-2xl px-5"
            disabled={pending}
          >
            <SparklesIcon className="mr-2 size-4" />
            {pending ? 'Sending…' : 'Send inquiry'}
          </Button>
        </div>
      </form>
    </div>
  )
}

