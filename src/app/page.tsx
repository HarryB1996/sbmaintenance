'use client'

import { Hero } from '@/components/sections/hero'
import { Section } from '@/components/ui/section'
import { FadeIn } from '@/components/ui/fade-in'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="bg-background">
      <Hero />

      {/* Services Index - The "List" Layout */}
      <Section className="py-24 md:py-32">
        <div className="container">
          <FadeIn>
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-16">
              Our Capabilities
            </h2>
          </FadeIn>

          <div className="border-t border-foreground/20">
            {/* Service 1 */}
            <FadeIn delay={0.1} fullWidth>
              <div className="group border-b border-foreground/10 py-12 md:py-16 hover:bg-muted/10 transition-colors cursor-pointer">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-8 md:px-8">
                  <span className="text-sm font-mono text-muted-foreground">01</span>
                  <h3 className="text-4xl md:text-6xl font-light text-foreground group-hover:translate-x-4 transition-transform duration-500">
                    Graffiti Removal
                  </h3>
                  <p className="max-w-md text-muted-foreground font-light">
                    Substrate-specific chemical and mechanical elimination for brick, glass, and concrete.
                  </p>
                  <div className="w-12 h-12 rounded-full border border-foreground/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-foreground">
                    &rarr;
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Service 2 */}
            <FadeIn delay={0.2} fullWidth>
              <div className="group border-b border-foreground/10 py-12 md:py-16 hover:bg-muted/10 transition-colors cursor-pointer">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-8 md:px-8">
                  <span className="text-sm font-mono text-muted-foreground">02</span>
                  <h3 className="text-4xl md:text-6xl font-light text-foreground group-hover:translate-x-4 transition-transform duration-500">
                    Protective Coatings
                  </h3>
                  <p className="max-w-md text-muted-foreground font-light">
                    Sacrificial and non-sacrificial barriers to reduce future remediation costs.
                  </p>
                  <div className="w-12 h-12 rounded-full border border-foreground/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-foreground">
                    &rarr;
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Service 3 */}
            <FadeIn delay={0.3} fullWidth>
              <div className="group border-b border-foreground/10 py-12 md:py-16 hover:bg-muted/10 transition-colors cursor-pointer">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-8 md:px-8">
                  <span className="text-sm font-mono text-muted-foreground">03</span>
                  <h3 className="text-4xl md:text-6xl font-light text-foreground group-hover:translate-x-4 transition-transform duration-500">
                    Site Restoration
                  </h3>
                  <p className="max-w-md text-muted-foreground font-light">
                    High-pressure cleaning and facade revitalisation for neglected assets.
                  </p>
                  <div className="w-12 h-12 rounded-full border border-foreground/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all text-foreground">
                    &rarr;
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* Trust/Process Section - The "Functional" Grounding */}
      <Section className="py-24 bg-card text-card-foreground border-y border-border">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="text-display-large mb-8 leading-[0.9]">
                Our <br /> Process.
              </h2>
              <p className="text-xl font-light text-muted-foreground max-w-lg mb-8">
                Our removal process is scientifically calibrated to ensure zero damage to the underlying surface.
              </p>
              <Button size="lg" className="rounded-full px-8 h-12 text-base font-medium" asChild>
                <Link href="/contact">Deploy Team</Link>
              </Button>
            </FadeIn>

            <div className="grid gap-8">
              <FadeIn delay={0.2} className="flex gap-6 items-start">
                <span className="text-xs font-mono font-bold border border-primary/30 rounded-full w-8 h-8 flex items-center justify-center mt-1 text-foreground">1</span>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Analysis</h3>
                  <p className="text-muted-foreground font-light">We identify the substrate and the paint type to select the exact chemical or abrasive agent required.</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.3} className="flex gap-6 items-start">
                <span className="text-xs font-mono font-bold border border-primary/30 rounded-full w-8 h-8 flex items-center justify-center mt-1 text-foreground">2</span>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Extraction</h3>
                  <p className="text-muted-foreground font-light">Application of reagents followed by pressure washing or soft washing to lift the pigment.</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.4} className="flex gap-6 items-start">
                <span className="text-xs font-mono font-bold border border-primary/30 rounded-full w-8 h-8 flex items-center justify-center mt-1 text-foreground">3</span>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">Protection</h3>
                  <p className="text-muted-foreground font-light">Application of breathable sacrificial coatings to prevent future adhesion.</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </Section>

      {/* Big Data Section */}
      <Section className="py-32 bg-foreground text-background overflow-hidden">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-24">
            <div>
              <FadeIn>
                <p className="text-2xl font-light leading-relaxed text-muted mb-12">
                  &quot;Speed is our currency. We restore the sanctity of public spaces before the ink fully dries.&quot;
                </p>
                <Link href="/contact" className="inline-block border-b border-background pb-1 text-sm font-bold uppercase tracking-widest hover:opacity-70">
                  Start a Project
                </Link>
              </FadeIn>
            </div>
            <div className="space-y-16">
              <FadeIn delay={0.2}>
                <div>
                  <span className="block text-8xl md:text-9xl font-thin tracking-tighter">24<span className="text-4xl">h</span></span>
                  <span className="block text-sm font-mono text-muted mt-2">AVG RESPONSE TIME</span>
                </div>
              </FadeIn>
              <FadeIn delay={0.4}>
                <div>
                  <span className="block text-8xl md:text-9xl font-thin tracking-tighter">100<span className="text-4xl">%</span></span>
                  <span className="block text-sm font-mono text-muted mt-2">WELLINGTON OWNED</span>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </Section>
    </main>
  )
}
