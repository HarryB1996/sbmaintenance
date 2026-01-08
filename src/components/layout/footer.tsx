'use client'

import Link from 'next/link'
import { FadeIn } from '../ui/fade-in'

export function Footer() {
    return (
        <footer className="bg-foreground text-background py-24 md:py-32 overflow-hidden">
            <div className="container">
                <div className="grid lg:grid-cols-2 gap-24 items-start mb-24">
                    {/* Giant CTA */}
                    <div>
                        <FadeIn>
                            <h2 className="text-display-giant leading-[0.8] mb-8">
                                Say<br />Hello.
                            </h2>
                            <p className="text-muted text-xl max-w-sm mb-8">
                                Wellington's premier graffiti removal production unit. Always at the ready.
                            </p>
                            <a
                                href="mailto:info@sbmaintenance.co.nz"
                                className="text-2xl font-light hover:text-muted transition-colors border-b border-background pb-1 inline-block"
                            >
                                info@sbmaintenance.co.nz
                            </a>
                        </FadeIn>
                    </div>

                    {/* Navigation Columns */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 pt-4">
                        <FadeIn delay={0.2} className="space-y-6">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-muted">Sitemap</h4>
                            <ul className="space-y-4">
                                <li><Link href="/" className="hover:text-muted transition-colors">Home</Link></li>
                                <li><Link href="/gallery" className="hover:text-muted transition-colors">Work</Link></li>
                                <li><Link href="/contact" className="hover:text-muted transition-colors">Contact</Link></li>
                            </ul>
                        </FadeIn>

                        <FadeIn delay={0.3} className="space-y-6">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-muted">Social</h4>
                            <ul className="space-y-4">
                                <li><a href="#" className="hover:text-muted transition-colors">Instagram</a></li>
                                <li><a href="#" className="hover:text-muted transition-colors">LinkedIn</a></li>
                                <li><a href="#" className="hover:text-muted transition-colors">Facebook</a></li>
                            </ul>
                        </FadeIn>

                        <FadeIn delay={0.4} className="space-y-6 col-span-2 sm:col-span-1">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-muted">Legal</h4>
                            <ul className="space-y-4">
                                <li><Link href="/privacy" className="hover:text-muted transition-colors">Privacy</Link></li>
                                <li><Link href="/terms" className="hover:text-muted transition-colors">Terms</Link></li>
                                <li className="text-muted text-sm pt-4">© {new Date().getFullYear()} SB Maint.</li>
                            </ul>
                        </FadeIn>
                    </div>
                </div>

                {/* Big Bottom Brand */}
                <FadeIn delay={0.5}>
                    <div className="border-t border-background/10 pt-8 flex justify-between items-end">
                        <span className="text-[12vw] leading-none font-bold tracking-tighter text-background opacity-[0.03] select-none">
                            SBM.
                        </span>
                    </div>
                </FadeIn>
            </div>
        </footer>
    )
}
