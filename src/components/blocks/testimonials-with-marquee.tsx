import { cn } from "@/lib/utils"
import { TestimonialCard, TestimonialAuthor } from "@/components/ui/testimonial-card"
import { useRef, useEffect, useCallback } from "react"

interface TestimonialsSectionProps {
    title: string
    description: string
    testimonials: Array<{
        author: TestimonialAuthor
        text: string
        href?: string
    }>
    className?: string
}

const GAP = 16
const CARD_W = 320
const AUTO_SPEED = 0.5 // px per frame

export function TestimonialsSection({
    title,
    description,
    testimonials,
    className
}: TestimonialsSectionProps) {
    const trackRef = useRef<HTMLDivElement>(null)
    const offsetRef = useRef(0)
    const isDragging = useRef(false)
    const dragStartX = useRef(0)
    const dragStartOffset = useRef(0)
    const rafRef = useRef(0)

    const setWidth = testimonials.length * (CARD_W + GAP)
    // Render 5 copies to fill any screen + drag buffer
    const copies = 5

    const applyTransform = useCallback(() => {
        if (!trackRef.current) return
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
    }, [])

    // Seamless wrap: keep offset in range (-setWidth, 0]
    const normalizeOffset = useCallback(() => {
        if (setWidth <= 0) return
        while (offsetRef.current < -setWidth) offsetRef.current += setWidth
        while (offsetRef.current > 0) offsetRef.current -= setWidth
    }, [setWidth])

    // Animation loop
    useEffect(() => {
        const tick = () => {
            if (!isDragging.current) {
                offsetRef.current -= AUTO_SPEED
                normalizeOffset()
                applyTransform()
            }
            rafRef.current = requestAnimationFrame(tick)
        }
        rafRef.current = requestAnimationFrame(tick)

        // Pause when tab hidden
        const onVis = () => {
            if (document.hidden) {
                cancelAnimationFrame(rafRef.current)
            } else {
                rafRef.current = requestAnimationFrame(tick)
            }
        }
        document.addEventListener('visibilitychange', onVis)

        return () => {
            cancelAnimationFrame(rafRef.current)
            document.removeEventListener('visibilitychange', onVis)
        }
    }, [normalizeOffset, applyTransform])

    // Mouse drag handlers
    const onPointerDown = useCallback((e: React.PointerEvent) => {
        isDragging.current = true
        dragStartX.current = e.clientX
        dragStartOffset.current = offsetRef.current
            ; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }, [])

    const onPointerMove = useCallback((e: React.PointerEvent) => {
        if (!isDragging.current) return
        const delta = e.clientX - dragStartX.current
        offsetRef.current = dragStartOffset.current + delta
        normalizeOffset()
        applyTransform()
    }, [normalizeOffset, applyTransform])

    const onPointerUp = useCallback(() => {
        isDragging.current = false
    }, [])

    return (
        <section className={cn(
            "bg-transparent text-foreground",
            "py-12 sm:py-24 md:py-32 px-0",
            className
        )}>
            <div className="mx-auto flex max-w-container flex-col items-center gap-4 text-center sm:gap-16">
                <div className="flex flex-col items-center gap-4 px-4 sm:gap-8">
                    <h2 className="max-w-[720px] text-3xl md:text-5xl font-semibold leading-tight text-neutral-900 dark:text-white">
                        {title}
                    </h2>
                    <p className="text-md max-w-[600px] font-medium text-neutral-600 dark:text-neutral-400 sm:text-xl">
                        {description}
                    </p>
                </div>

                <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
                    <div
                        className="w-full overflow-hidden py-4 cursor-grab active:cursor-grabbing touch-pan-y"
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerUp}
                        onPointerCancel={onPointerUp}
                    >
                        <div
                            ref={trackRef}
                            className="flex select-none"
                            style={{ gap: GAP, willChange: 'transform' }}
                        >
                            {[...Array(copies)].map((_, setIndex) =>
                                testimonials.map((testimonial, i) => (
                                    <TestimonialCard
                                        key={`${setIndex}-${i}`}
                                        {...testimonial}
                                        className="w-[320px] flex-shrink-0 pointer-events-none"
                                    />
                                ))
                            )}
                        </div>
                    </div>

                    <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 sm:block" style={{ background: 'linear-gradient(to right, #050505, transparent)' }} />
                    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 sm:block" style={{ background: 'linear-gradient(to left, #050505, transparent)' }} />
                </div>
            </div>
        </section>
    )
}
