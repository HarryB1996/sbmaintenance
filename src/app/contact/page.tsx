'use client'

import { ContactForm } from '@/components/sections/contact-form'
import { Section } from '@/components/ui/section'
import { FadeIn } from '@/components/ui/fade-in'

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-background pt-24 md:pt-32">
            <Section>
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                    {/* Left Column: Manifesto */}
                    <div className="space-y-16">
                        <FadeIn>
                            <h1 className="text-display-giant text-foreground leading-[0.8]">
                                Get in<br />
                                <span className="ml-12 lg:ml-24">Touch.</span>
                            </h1>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <p className="text-2xl font-light text-muted-foreground leading-relaxed max-w-md">
                                Deployment readiness is 24/7. We await your signal for rapid remediation.
                            </p>
                        </FadeIn>

                        <FadeIn delay={0.4} className="grid sm:grid-cols-2 gap-12 border-t border-foreground pt-12">
                            <div>
                                <span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Secure Line</span>
                                <a href="tel:0800726246" className="text-3xl font-light text-foreground hover:text-muted-foreground transition-colors">
                                    0800 726 246
                                </a>
                            </div>
                            <div>
                                <span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Email Us</span>
                                <a href="mailto:info@sbmaintenance.co.nz" className="text-xl font-light text-foreground hover:text-muted-foreground transition-colors">
                                    info@sbmaintenance.co.nz
                                </a>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right Column: The Input Terminal */}
                    <FadeIn delay={0.6} direction="left">
                        <div className="relative">
                            {/* Decorative elements */}
                            <div className="absolute -top-12 -left-12 text-muted-foreground text-9xl font-thin opacity-20 pointer-events-none select-none">
                                +
                            </div>
                            <ContactForm />
                        </div>
                    </FadeIn>
                </div>
            </Section>
        </div>
    )
}
