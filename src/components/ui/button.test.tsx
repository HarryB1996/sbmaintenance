import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from './button'

describe('Button', () => {
    it('renders correctly', () => {
        render(<Button>Click me</Button>)
        expect(screen.getByRole('button', { name: /click me/i })).toBeDefined()
    })

    it('applies variant classes', () => {
        render(<Button variant="secondary">Secondary</Button>)
        const text = screen.getByText('Secondary')
        expect(text.className).toContain('bg-slate-900')
    })
})
