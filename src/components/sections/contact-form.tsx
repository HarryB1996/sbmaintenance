'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useState } from 'react'

const formSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(8, 'Phone number is required'),
    message: z.string().min(10, 'Please tell us how we can help'),
})

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            message: '',
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500))
        setIsSubmitting(false)
        setIsSuccess(true)
        form.reset()
    }

    return (
        <div className="bg-card border border-border p-10 rounded-3xl shadow-lg">
            <div className="mb-8 pb-4 border-b border-border">
                <h3 className="text-xl font-light text-foreground mb-1">Send us a message</h3>
                <p className="text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
            </div>

            {isSuccess ? (
                <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-muted text-foreground rounded-full mb-6">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Message Sent</h3>
                    <p className="text-muted-foreground">Thanks for getting in touch. We'll be in contact shortly.</p>
                    <Button
                        className="mt-8"
                        variant="outline"
                        onClick={() => setIsSuccess(false)}
                    >
                        Send Another Message
                    </Button>
                </div>
            ) : (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Name</label>
                        <Input
                            placeholder="Your Name"
                            {...form.register('name')}
                            className="h-12 rounded-lg border-input bg-background/50 text-foreground focus:bg-background focus:ring-2 focus:ring-primary transition-all placeholder:text-muted-foreground"
                        />
                        {form.formState.errors.name && (
                            <p className="text-xs text-destructive font-medium">{form.formState.errors.name.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</label>
                        <Input
                            type="email"
                            placeholder="email@example.com"
                            {...form.register('email')}
                            className="h-12 rounded-lg border-input bg-background/50 text-foreground focus:bg-background focus:ring-2 focus:ring-primary transition-all placeholder:text-muted-foreground"
                        />
                        {form.formState.errors.email && (
                            <p className="text-xs text-destructive font-medium">{form.formState.errors.email.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Phone</label>
                        <Input
                            placeholder="Phone Number"
                            {...form.register('phone')}
                            className="h-12 rounded-lg border-input bg-background/50 text-foreground focus:bg-background focus:ring-2 focus:ring-primary transition-all placeholder:text-muted-foreground"
                        />
                        {form.formState.errors.phone && (
                            <p className="text-xs text-destructive font-medium">{form.formState.errors.phone.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Message</label>
                        <Textarea
                            placeholder="How can we help?"
                            className="min-h-[120px] rounded-lg border-input bg-background/50 text-foreground focus:bg-background focus:ring-2 focus:ring-primary transition-all font-sans text-sm placeholder:text-muted-foreground"
                            {...form.register('message')}
                        />
                        {form.formState.errors.message && (
                            <p className="text-xs text-destructive font-medium">{form.formState.errors.message.message}</p>
                        )}
                    </div>

                    <Button type="submit" className="w-full h-12 rounded-full text-base" size="lg" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                </form>
            )}
        </div>
    )
}
