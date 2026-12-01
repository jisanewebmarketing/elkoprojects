'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useRef, useState } from 'react'
import { ArrowRight, ChevronsLeftRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { transformations, type Transformation } from '@/content/transformations'

export function BeforeAfterSection() {
  // Nothing renders until real before/after pairs are supplied.
  if (transformations.length === 0) return null

  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Before & After"
          title="Major Transformations"
          body="Drag each slider to reveal the change — from damage and defect to fully restored."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {transformations.map((t) => (
            <li key={t.title}>
              <TransformationCard item={t} />
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-sm border border-input px-6 py-3.5 font-semibold transition-colors hover:bg-secondary"
          >
            More transformations <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}

function TransformationCard({ item }: { item: Transformation }) {
  return (
    <figure className="flex flex-col">
      <BeforeAfterSlider item={item} />
      <figcaption className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">{item.tag}</p>
        <h3 className="mt-1 font-display text-lg font-bold">{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.blurb}</p>
      </figcaption>
    </figure>
  )
}

function BeforeAfterSlider({ item }: { item: Transformation }) {
  const [pos, setPos] = useState(50)
  const frameRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const setFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(0, Math.min(100, pct)))
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setFromClientX(e.clientX)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) setFromClientX(e.clientX)
  }
  const stop = () => {
    dragging.current = false
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 4))
    if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 4))
  }

  return (
    <div
      ref={frameRef}
      className="relative aspect-[4/3] touch-none select-none overflow-hidden rounded-lg border border-border bg-ink shadow-sm"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerLeave={stop}
    >
      {/* AFTER — full image underneath */}
      <Image
        src={item.afterImage}
        alt={item.afterAlt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="pointer-events-none object-cover"
      />
      {/* BEFORE — same framing, clipped to the left of the divider */}
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={item.beforeImage}
          alt={item.beforeAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-ink/75 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-ink-foreground backdrop-blur-sm">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-sm bg-primary px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
        After
      </span>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ink-foreground/90" style={{ left: `${pos}%` }}>
        <button
          type="button"
          role="slider"
          aria-label={`Reveal before and after — ${item.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-2 ring-ink-foreground/80 focus:outline-none focus-visible:ring-4"
        >
          <ChevronsLeftRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  )
}
