'use client'

import Image from 'next/image'
import { Section } from '@/components/ui/section'
import { FadeIn } from '@/components/ui/fade-in'

const galleryImages = [
    {
        src: 'https://nz.rs-cdn.com/images/nwsba-71ayf/feature/ef0cb0d055183ac3a832ba1217e23353__ca22/hcrop1920x580@stretch.jpg',
        alt: 'Large scale graffiti removal'
    },
    {
        src: 'https://dzpdbgwih7u1r.cloudfront.net/96a7132b-87e1-46e4-983e-24c92cec11a9/9c9d7d8f-f3ee-4afd-987f-ec81e13bb646/9c9d7d8f-f681-43ff-8d49-14ca2437360e/w282h400-75e214433e4f826a0a52aa400da965e7.jpg',
        alt: 'Before and after removal'
    },
    {
        src: 'https://dzpdbgwih7u1r.cloudfront.net/96a7132b-87e1-46e4-983e-24c92cec11a9/9c9d7dae-893d-4ab0-ac11-bcf2caf901ba/9c9d7dae-8be2-4568-8513-ec761ee74697/w298h400-1760cd9be3b67142be5ded10d1c9948a.jpg',
        alt: 'Brick wall restoration'
    },
    {
        src: 'https://dzpdbgwih7u1r.cloudfront.net/96a7132b-87e1-46e4-983e-24c92cec11a9/9c9d7d9c-2749-4ce5-9c52-49a5c890dbb0/9c9d7d9c-29cf-4224-bdba-d94c13bce957/w331h400-a7fe8d83562ceb7ccda735571358808b.png',
        alt: 'Surface cleaning result'
    },
    {
        src: 'https://dzpdbgwih7u1r.cloudfront.net/96a7132b-87e1-46e4-983e-24c92cec11a9/9c9d7da6-6312-4803-a3c2-9054130213f3/9c9d7da6-65df-4093-9a67-98fc0614a206/w400h263-563c68e882b89bfbe2d696de4091bf21.png',
        alt: 'Equipment and van'
    }
]

export default function GalleryPage() {
    return (
        <Section className="bg-background min-h-screen pt-32">
            <div className="max-w-[90vw] mb-24">

                <FadeIn>
                    <h1 className="text-display-large text-foreground mb-6">
                        Selected Works
                    </h1>
                    <p className="text-xl font-light text-muted-foreground max-w-xl">
                        A visual catalogue of restoration and recovery.
                    </p>
                </FadeIn>
            </div>

            <div className="columns-1 md:columns-2 gap-8 space-y-8">
                {galleryImages.map((img, idx) => (
                    <FadeIn key={idx} delay={idx * 0.1}>
                        <div
                            className="group relative w-full overflow-hidden bg-card mb-8"
                        >
                            <div className="relative aspect-[4/3] md:aspect-[3/4]">
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>
                            <div className="pt-4">
                                <p className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground">Exhibit 0{idx + 1}</p>
                                <p className="text-lg font-light text-foreground">{img.alt}</p>
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </Section>
    )
}
