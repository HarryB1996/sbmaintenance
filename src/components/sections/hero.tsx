'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FadeIn } from '@/components/ui/fade-in'

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex flex-col justify-end pb-24 border-b border-border bg-background overflow-hidden">

            {/* Background/Art Element - Parallax Hint */}
            <motion.div
                className="absolute top-0 right-0 w-[50vw] h-[70vh] opacity-10 pointer-events-none"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ duration: 1.5 }}
            >
                <Image
                    src="https://nz.rs-cdn.com/images/nwsba-71ayf/feature/ef0cb0d055183ac3a832ba1217e23353__0cee/hcrop1920x1200@stretch.jpg"
                    alt="Texture"
                    fill
                    className="object-cover grayscale dark:invert"
                />
            </motion.div>

            <div className="container relative z-10">
                <div className="max-w-[90vw]">

                    <FadeIn duration={1} delay={0.2} direction="none">
                        <h1 className="text-display-giant text-foreground mb-8">
                            Restoring <br />
                            <span className="ml-[10vw]">Civic Pride.</span>
                        </h1>
                    </FadeIn>

                    <FadeIn duration={1} delay={0.6} className="max-w-xl ml-[5vw]">
                        <p className="text-xl md:text-2xl font-light text-muted-foreground leading-relaxed mb-12">
                            We are the quiet infrastructure behind Wellington's cleanest public spaces.
                            Specialist removal and surface protection since 2005.
                        </p>

                        <div className="flex items-center gap-8">
                            <Link href="/contact" className="group flex items-center gap-4 text-foreground">
                                <div className="h-12 w-12 rounded-full border border-foreground flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors">
                                    <span className="text-lg">↓</span>
                                </div>
                                <span className="text-sm font-bold uppercase tracking-widest">Get The Squad</span>
                            </Link>

                            <Link href="/gallery" className="text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground">
                                View Archive
                            </Link>
                        </div>
                    </FadeIn>

                </div>
            </div>
        </section>
    )
}
