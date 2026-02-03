"use client"

import Image from "next/image"
import { Separator } from "@/components/ui/separator"

// Add your poster images here
const posters = [
  {
    src: "/posters/01.png",
    alt: "Poster 1",
  },
  {
    src: "/posters/02.png",
    alt: "Poster 2",
  },
  {
    src: "/litigation/01.png",
    alt: "Poster 3",
  },
  {
    src: "/litigation/02.png",
    alt: "Poster 4",
  },
  {
    src: "/litigation/03.png",
    alt: "Poster 5",
  },
  {
    src: "/m&a/01.png",
    alt: "Poster 6",
  },
  {
    src: "/m&a/02.png",
    alt: "Poster 7",
  },
  {
    src: "/m&a/03.png",
    alt: "Poster 8",
  },
  {
    src: "/white-collar/01.png",
    alt: "Poster 9",
  },
  {
    src: "/white-collar/02.png",
    alt: "Poster 10",
  },
  {
    src: "/white-collar/03.png",
    alt: "Poster 11",
  },
]

export default function PostersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Title Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
            Posters
          </h1>
          <p className="mx-auto max-w-[42rem] text-lg leading-relaxed text-muted-foreground">
            A collection of visual work for Sanctum.
          </p>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Gallery Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posters.map((poster, index) => (
            <div
              key={index}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-border transition-all duration-300 hover:scale-[1.02] hover:border-[#C9A24A]/30"
            >
              <Image
                src={poster.src}
                alt={poster.alt}
                fill
                className="object-cover transition-opacity duration-300 group-hover:opacity-95"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="text-xl font-light tracking-wider" style={{ fontFamily: '"Trajan Pro", "Cinzel", "Times New Roman", serif' }}>
              SANCTUM
            </div>
            <p className="text-sm text-muted-foreground">
              Private intelligence environment for serious legal matters.
            </p>
            <Separator className="my-4 w-24" />
            <p className="text-xs text-muted-foreground/60">
              &copy; {new Date().getFullYear()} Sanctum. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
