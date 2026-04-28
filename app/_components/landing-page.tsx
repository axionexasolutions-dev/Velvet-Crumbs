'use client'

import * as React from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion'
import {
  ArrowRightIcon,
  CakeSliceIcon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  ClockIcon,
  HeartHandshakeIcon,
  MapPinIcon,
  MenuIcon,
  SparklesIcon,
  StarIcon,
  TruckIcon,
  XIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ContactForm } from '@/components/contact-form'
import { cn } from '@/lib/utils'

const ASSETS = [
  '/assets/1.jpg',
  '/assets/2.jpg',
  '/assets/3.jpg',
  '/assets/4.jpg',
  '/assets/5.jpg',
  '/assets/6.jpg',
  '/assets/7.jpg',
  '/assets/8.jpg',
  '/assets/9.jpg',
] as const

const CAKES = [
  { src: ASSETS[0], name: 'Signature Velvet Bloom', price: '$39' },
  { src: ASSETS[1], name: 'Berry Cloud Cake', price: '$32' },
  { src: ASSETS[2], name: 'Golden Ribbon Delight', price: '$45' },
  { src: ASSETS[3], name: 'Midnight Cocoa Stack', price: '$42' },
  { src: ASSETS[4], name: 'Rose Garden Classic', price: '$35' },
  { src: ASSETS[5], name: 'Lemon Silk Celebration', price: '$29' },
  { src: ASSETS[6], name: 'Minimal Marble Cream', price: '$34' },
  { src: ASSETS[7], name: 'Pastel Party Pop', price: '$27' },
  { src: ASSETS[8], name: 'Champagne Pearl Tier', price: '$59' },
] as const

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow: string
  title: string
  subtitle: string
  className?: string
}) {
  return (
    <div className={cn('mx-auto max-w-2xl text-center', className)}>
      <p className="text-xs font-semibold tracking-[0.2em] text-black/60">
        {eyebrow.toUpperCase()}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-black sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-7 text-black/65">{subtitle}</p>
    </div>
  )
}

function MotionIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}

export function LandingPage() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 8)
  })

  return (
    <div className="flex-1">
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={false}
        animate={{
          paddingTop: scrolled ? 10 : 14,
          paddingBottom: scrolled ? 10 : 14,
        }}
        transition={{ duration: 0.2 }}
      >
        <div className="mx-auto w-full max-w-6xl px-3 sm:px-6">
          <div
            className={cn(
              'flex items-center justify-between',
              'px-3 py-2 sm:px-4',
              scrolled
                ? 'rounded-3xl border bg-background/70 backdrop-blur shadow-[0_20px_60px_-40px_rgba(0,0,0,0.35)]'
                : 'rounded-[2.2rem] border border-transparent bg-transparent shadow-none'
            )}
          >
            <a href="#top" className="flex cursor-pointer items-center gap-2">
              <div className="grid size-9 place-items-center rounded-2xl bg-black text-white">
                <CakeSliceIcon className="size-4" />
              </div>
              <span className="text-sm font-semibold tracking-tight">Velvet Crumbs</span>
            </a>

            <div className="flex items-center gap-2">
              <nav className="hidden items-center gap-6 text-sm font-bold text-black/80 md:flex">
                <a className="cursor-pointer hover:text-black" href="#cakes">
                  Cakes
                </a>
                <a className="cursor-pointer hover:text-black" href="#why-us">
                  Why us
                </a>
                <a className="cursor-pointer hover:text-black" href="#services">
                  Services
                </a>
                <a className="cursor-pointer hover:text-black" href="#reviews">
                  Reviews
                </a>
                <a className="cursor-pointer hover:text-black" href="#faq">
                  FAQ
                </a>
              </nav>

              <Button asChild className="cursor-pointer rounded-2xl">
                <a href="#contact">
                  Order now <ArrowRightIcon className="ml-2 size-4" />
                </a>
              </Button>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="ml-1 grid size-11 cursor-pointer place-items-center rounded-2xl border bg-white/50 text-black/80 backdrop-blur md:hidden"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <motion.div
            initial={false}
            animate={mobileOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={cn(
              'overflow-hidden md:hidden',
              scrolled ? 'mt-2' : 'mt-3'
            )}
          >
            <div className="rounded-3xl border bg-background/80 backdrop-blur shadow-[0_18px_50px_-45px_rgba(0,0,0,0.35)]">
              <div className="grid gap-1 p-3 text-sm font-bold text-black/80">
                {[
                  { href: '#cakes', label: 'Cakes' },
                  { href: '#why-us', label: 'Why us' },
                  { href: '#services', label: 'Services' },
                  { href: '#reviews', label: 'Reviews' },
                  { href: '#faq', label: 'FAQ' },
                ].map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="cursor-pointer rounded-2xl px-3 py-2 hover:bg-white/60"
                    onClick={() => setMobileOpen(false)}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.header>

      <main id="top">
        <div className="h-20 sm:h-24" />
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-24 -top-28 size-96 rounded-full bg-white/55 blur-3xl" />
            <div className="absolute -right-24 top-24 size-[28rem] rounded-full bg-fuchsia-200/35 blur-3xl" />
            <div className="absolute bottom-[-10rem] left-1/3 size-[34rem] rounded-full bg-sky-200/30 blur-3xl" />
          </div>

          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:py-24">
            <div>
              <MotionIn>
                <div className="inline-flex items-center gap-2 rounded-full border bg-white/60 px-3 py-1 text-xs font-medium text-black/70">
                  <SparklesIcon className="size-3.5" />
                  Freshly baked, custom-designed, delivered with care
                </div>
              </MotionIn>

              <MotionIn delay={0.05}>
                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-black sm:text-5xl">
                  A cake so pretty, your guests will pause before the first slice.
                </h1>
              </MotionIn>

              <MotionIn delay={0.1}>
                <p className="mt-4 text-base leading-7 text-black/70 sm:text-lg">
                  Birthdays, weddings, and brand events—crafted with real ingredients and a
                  design-first approach. Choose a flavor, share your theme, and we’ll do the
                  rest.
                </p>
              </MotionIn>

              <MotionIn delay={0.15}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button asChild size="lg" className="h-11 cursor-pointer rounded-2xl px-6">
                    <a href="#contact">
                      Get a quote <ArrowRightIcon className="ml-2 size-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-11 cursor-pointer rounded-2xl bg-white/55 px-6"
                  >
                    <a href="#cakes">See cake gallery</a>
                  </Button>
                </div>
              </MotionIn>

              <MotionIn delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    { icon: CalendarDaysIcon, label: '48–72h lead time' },
                    { icon: TruckIcon, label: 'Delivery available' },
                    { icon: MapPinIcon, label: 'Citywide coverage' },
                  ].map((it) => (
                    <div
                      key={it.label}
                      className="flex items-center gap-2 rounded-2xl border bg-white/55 px-3 py-2 text-sm text-black/70"
                    >
                      <it.icon className="size-4" />
                      <span className="truncate">{it.label}</span>
                    </div>
                  ))}
                </div>
              </MotionIn>
            </div>

            <MotionIn className="relative" delay={0.1}>
              <motion.div
                initial={reduce ? false : { rotate: -2, scale: 0.98, opacity: 0 }}
                animate={reduce ? undefined : { rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="relative mx-auto aspect-[4/5] w-full max-w-[28rem] overflow-hidden rounded-[2.5rem] border bg-white/40 shadow-[0_30px_90px_-50px_rgba(0,0,0,0.35)]"
              >
                <Image
                  src={ASSETS[0]}
                  alt="Featured custom cake"
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 520px, 92vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-white/80">Featured</p>
                      <p className="text-lg font-semibold tracking-tight text-white">
                        Signature Velvet Bloom
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
                      <StarIcon className="size-3.5 fill-white" />
                      4.9 rating
                    </div>
                  </div>
                </div>
              </motion.div>
            </MotionIn>
          </div>
        </section>

        {/* GALLERY */}
        <section id="cakes" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SectionHeading
            eyebrow="Cake gallery"
            title="Designs that match your theme"
            subtitle="From minimalist elegance to bold celebrations—pick a style and we’ll tailor flavors, colors, and finishing details."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAKES.map((cake, idx) => (
              <MotionIn key={cake.src} delay={Math.min(idx * 0.03, 0.18)}>
                <a
                  href="#contact"
                  className="group relative block aspect-[4/3] cursor-pointer overflow-hidden rounded-3xl border bg-white/45 shadow-[0_18px_50px_-45px_rgba(0,0,0,0.35)]"
                >
                  <Image
                    src={cake.src}
                    alt={`${cake.name} cake`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 92vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold tracking-tight text-white">
                          {cake.name}
                        </p>
                        <p className="mt-1 text-xs text-white/75">
                          Tap to order • Customizable flavors
                        </p>
                      </div>
                      <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        {cake.price}
                      </span>
                    </div>
                  </div>
                </a>
              </MotionIn>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why-us" className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="rounded-[2.75rem] border bg-white/55 p-6 sm:p-10">
            <SectionHeading
              eyebrow="Why choose us"
              title="Reliable, tasteful, and made to match your vibe"
              subtitle="If you’re sending this in a cold email, these points answer the buyer’s “can I trust you?” instantly."
              className="text-left mx-0 max-w-none"
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: CheckCircle2Icon,
                  title: 'Design accuracy',
                  desc: 'We match color palettes and themes with clean finishes and premium details.',
                },
                {
                  icon: ClockIcon,
                  title: 'On-time delivery',
                  desc: 'Clear timelines, careful packaging, and optional setup for events.',
                },
                {
                  icon: HeartHandshakeIcon,
                  title: 'Stress-free ordering',
                  desc: 'Simple quote, quick approvals, and friendly updates from start to finish.',
                },
              ].map((it, i) => (
                <MotionIn key={it.title} delay={0.05 + i * 0.05}>
                  <div className="h-full rounded-3xl border bg-white/60 p-6">
                    <div className="grid size-11 place-items-center rounded-2xl bg-black text-white">
                      <it.icon className="size-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight">{it.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-black/65">{it.desc}</p>
                  </div>
                </MotionIn>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="rounded-[2.75rem] border bg-white/55 p-6 sm:p-10">
            <SectionHeading
              eyebrow="Services"
              title="Everything you need for a sweet moment"
              subtitle="Choose a package, then personalize with flavors, toppers, and color palettes. Perfect for cold emails and quick ordering."
              className="text-left mx-0 max-w-none"
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: CakeSliceIcon,
                  title: 'Custom cakes',
                  desc: 'Theme-based designs, hand-piped details, fondant or buttercream finishes.',
                },
                {
                  icon: TruckIcon,
                  title: 'Delivery & setup',
                  desc: 'On-time delivery with careful packaging, plus optional display setup.',
                },
                {
                  icon: SparklesIcon,
                  title: 'Dessert tables',
                  desc: 'Cupcakes, macarons, brownies, and mini bites that match your palette.',
                },
              ].map((it, i) => (
                <MotionIn key={it.title} delay={0.05 + i * 0.05}>
                  <div className="h-full rounded-3xl border bg-white/60 p-6">
                    <div className="grid size-11 place-items-center rounded-2xl bg-black text-white">
                      <it.icon className="size-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight">{it.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-black/65">{it.desc}</p>
                  </div>
                </MotionIn>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
          <SectionHeading
            eyebrow="Reviews"
            title="Loved by hosts and event planners"
            subtitle="A few short testimonials to help you convert cold emails into replies."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {[
              {
                name: 'Nadia • Birthday',
                quote:
                  'The design matched our theme perfectly—and it tasted even better than it looked.',
              },
              {
                name: 'Rafi • Wedding',
                quote:
                  'Flawless delivery and setup. Guests kept asking where we ordered from.',
              },
              {
                name: 'Imran • Brand event',
                quote:
                  'Elegant, modern, and on-brand. Our clients actually took photos before eating.',
              },
            ].map((t, i) => (
              <MotionIn key={t.name} delay={0.04 + i * 0.05}>
                <div className="rounded-3xl border bg-white/55 p-6">
                  <div className="flex items-center gap-1 text-amber-600">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <StarIcon key={idx} className="size-4 fill-amber-500" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-6 text-black/70">“{t.quote}”</p>
                  <p className="mt-4 text-sm font-semibold">{t.name}</p>
                </div>
              </MotionIn>
            ))}
          </div>
        </section>

        {/* FAQ + CONTACT */}
        <section id="faq" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <div className="rounded-[2.75rem] border bg-white/55 p-6 sm:p-10">
              <SectionHeading
                eyebrow="FAQ"
                title="Quick answers (to remove friction)"
                subtitle="These are the questions people ask right before they book."
                className="text-left mx-0 max-w-none"
              />

              <Accordion type="single" collapsible className="mt-6">
                <AccordionItem value="a">
                  <AccordionTrigger>How much does a custom cake cost?</AccordionTrigger>
                  <AccordionContent>
                    Pricing depends on servings + design complexity. Share your date, theme,
                    and servings and we’ll reply with a quote.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>How much notice do you need?</AccordionTrigger>
                  <AccordionContent>
                    Standard orders are best with 48–72 hours notice. For weddings and
                    large events, 1–2 weeks is ideal.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="c">
                  <AccordionTrigger>Do you deliver?</AccordionTrigger>
                  <AccordionContent>
                    Yes—delivery is available across the city. Setup is optional for tiered
                    cakes and dessert tables.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="d">
                  <AccordionTrigger>Can you match my color palette?</AccordionTrigger>
                  <AccordionContent>
                    Absolutely. Send your theme colors (or an inspiration photo) and we’ll
                    match frosting tones and finishing details.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div id="contact">
              <MotionIn>
                <ContactForm />
              </MotionIn>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-black/60">
                <span className="inline-flex items-center gap-1 rounded-full border bg-white/55 px-3 py-1">
                  <CalendarDaysIcon className="size-3.5" /> Fast turnaround
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border bg-white/55 px-3 py-1">
                  <TruckIcon className="size-3.5" /> Delivery available
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border bg-white/55 px-3 py-1">
                  <SparklesIcon className="size-3.5" /> Custom designs
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-background/60 text-center">

        <p className="font-medium text-black/70 py-8">© {new Date().getFullYear()} Velvet Crumbs</p>
      </footer>
    </div>
  )
}

