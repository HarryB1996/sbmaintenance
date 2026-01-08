'use client'

import Link from 'next/link'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export function Header() {
    const [isHidden, setIsHidden] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/gallery', label: 'Work' },
        { href: '/contact', label: 'Contact' },
    ]

    return (
        <>
            <motion.header
                className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-md border-b border-border/50"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="container flex h-24 items-center justify-between">

                    {/* Brand - Minimal */}
                    <Link href="/" className="group relative z-50">
                        <span className="text-2xl font-light tracking-tighter text-foreground">
                            sb<span className="font-bold">m</span>.
                        </span>
                    </Link>

                    {/* Desktop Nav - Minimal Text Links */}
                    <nav className="hidden md:flex items-center gap-12">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium hover:opacity-50 transition-opacity uppercase tracking-widest text-foreground"
                            >
                                {link.label}
                            </Link>
                        ))}

                        <ThemeToggle />

                        <a
                            href="tel:0800726246"
                            className="text-sm font-bold border border-foreground/20 px-4 py-2 rounded-full hover:bg-foreground hover:text-background transition-colors text-foreground"
                        >
                            0800 726 246
                        </a>
                    </nav>

                    {/* Mobile Toggle */}
                    <div className="flex items-center gap-4 md:hidden z-50">
                        <ThemeToggle />
                        <button
                            className="p-2 text-foreground"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Full Screen Mobile Menu */}
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-40 bg-background text-foreground flex flex-col items-center justify-center p-8"
                >
                    <nav className="flex flex-col space-y-8 text-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-5xl font-light tracking-tighter hover:text-muted-foreground transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </motion.div>
            )}
        </>
    )
}
