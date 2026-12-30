'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, Images, Play, ExternalLink } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

export type GalleryItem = {
  src: string
  caption: string
  type?: 'image' | 'video'
  poster?: string
}

export type ProjectDetail = {
  heading: string
  items: string[]
}

export type Project = {
  image: string
  title: string
  desc: string
  metrics: string[]
  tags: string[]
  gallery?: GalleryItem[]
  galleryLabel?: string
  details?: ProjectDetail[]
}

const projects: Project[] = [
  {
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DESIGN%20%282%29-bwRirtAAdKXrQHqrZBA2IWZ6V4rPoc.png',
    title: 'Suspended Dual-Band FR4 Patch Antenna with Air Gap & DGS',
    desc: 'Single-element gain-enhanced dual-band suspended microstrip patch antenna on a 1.6 mm FR4 substrate, combining chamfered patch edges, a 5 mm air-gap cavity, and a Defected Ground Structure (DGS) to suppress surface waves, optimize impedance matching, and boost radiation efficiency.',
    metrics: [
      'Gain: 7.59 dBi',
      'Directivity: 8.61 dBi',
      'VSWR: 1.26',
      'Return Loss: -18.80 dB',
    ],
    tags: ['CST Studio', 'Single-Element Gain', 'Air Gap,Chamfer & DGS'],
    gallery: [
      {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DESIGN%20%282%29-bwRirtAAdKXrQHqrZBA2IWZ6V4rPoc.png',
        caption:
          'CST Studio 3D air-gap stackup showing the suspended patch, FR4 substrate, and ground structure.',
      },
      {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Air%20Gap%20FR4%20S11-Zw4aUZqJP5C61Ul9zhucqq9pdlUiC3.png',
        caption:
          'S11 return-loss response with dual resonances near 1.58 GHz and 2.44 GHz; the 2.44 GHz marker is -18.80 dB.',
      },
      {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Air%20Gap%20FR4%20VSWR-0xqhTfMcnU1ml0F7ezzDWsJ1qWsKbW.png',
        caption:
          'VSWR response showing a 1.26 marker at 2.44 GHz.',
      },
      {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.582%20Ghz%20%20Realized%20gain%207.59%20dbi-0TS9WQg0WJ6N8RrTCAyQ5pMP2mnHZn.png',
        caption: '3D realized-gain pattern at 1.582 GHz with a peak of 7.59 dBi.',
      },
      {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.44%20Ghz%20%20Realized%20gain%206.2%20dbi-o90s1DrgqsJ4eP3mLv6MYXYc6AQ6lr.png',
        caption: '3D realized-gain pattern at 2.44 GHz with a peak of 6.2 dBi.',
      },
      {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.582%20Ghz%20Directivity%208.61dbi-akHXQtGp6Ag4RoDRMaUwWhpKYFDoLk.png',
        caption: '3D directivity pattern at 1.582 GHz with a peak of 8.61 dBi.',
      },
      {
        src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.44%20%20Ghz%20Directivity%208.34%20dbi-0scQuA8x94hgcMGKlVIIYYczGEoDPm.png',
        caption: '3D directivity pattern at 2.44 GHz with a peak of 8.34 dBi.',
      },
    ],
  },
  {
    image: '/projects/mmwave/geometry.jpeg',
    title: '77 GHz mmWave 1×4 Patch Antenna Array',
    desc: 'High-frequency automotive radar array engineered in CST Studio and applied to sub-millimeter crack detection on aluminium plates.',
    metrics: ['Gain: 12.4 dBi', 'S11: −41.97 dB'],
    tags: ['CST Studio', 'mmWave', 'Antenna Array'],
    gallery: [
      {
        src: '/projects/mmwave/geometry.jpeg',
        caption: '1×4 microstrip patch array with corporate feed network.',
      },
      {
        src: '/projects/mmwave/radiation-3d.png',
        caption: '3D far-field radiation pattern peaking at 12.4 dBi gain.',
      },
      {
        src: '/projects/mmwave/s11-deep.jpeg',
        caption: 'S-parameter resonance dip of −41.97 dB at 77.08 GHz.',
      },
      {
        src: '/projects/mmwave/s11-resonance.jpeg',
        caption: 'S1,1 return loss of −28.5 dB at 77.95 GHz over the plate.',
      },
      {
        src: '/projects/mmwave/efield-pristine.png',
        caption: '2D E-field distribution over a pristine aluminium plate.',
      },
      {
        src: '/projects/mmwave/efield-crack.png',
        caption: 'E-field response disrupted by a sub-millimeter crack.',
      },
      {
        src: '/projects/mmwave/s11-sensitivity.png',
        caption: 'S11 sensitivity shift across 0.2 mm and 1 mm crack widths.',
      },
    ],
  },
  {
    image: '/projects/yagi/farfield-3d.png',
    title: '433 MHz High-Gain Yagi-Uda Antenna',
    desc: 'Directional 433 MHz Yagi-Uda designed in CST Studio and validated on a NanoVNA-F V2, delivering high forward gain for long-range telemetry.',
    metrics: ['Measured: 8.68 dB', 'Zin ≈ 73 Ω'],
    tags: ['CST Studio', 'NanoVNA', 'RF Design'],
    gallery: [
      {
        src: '/projects/yagi/farfield-3d.png',
        caption: 'CST Studio 3D far-field radiation pattern for the 433 MHz Yagi-Uda antenna.',
      },
      {
        src: '/projects/yagi/farfield-2d.png',
        caption: 'CST Studio 2D far-field cut showing the antenna directivity across phi and theta.',
      },
      {
        src: '/projects/yagi/model-geometry.png',
        caption: 'CST Studio geometry view of the fabricated Yagi-Uda antenna model and driven element.',
      },
      {
        src: '/projects/yagi/s11-measurement.jpeg',
        caption: 'Measured S-parameter response showing the 433.62 MHz resonance marker.',
      },
      {
        type: 'video',
        src: '/projects/yagi/demo.mp4',
        poster: '/projects/yagi/vna-s21.jpg',
        caption:
          'Bench demonstration of the fabricated Yagi-Uda antenna during measurement.',
      },
    ],
  },
  {
    image: '/projects/dualband/array-geometry.jpeg',
    title: 'Dual-Band GPS/WLAN Antenna Array',
    desc: 'Compact U-slot microstrip array simulated in CST Studio, resonating simultaneously in the GPS L1 (1.5 GHz) and WLAN (2.4 GHz) bands.',
    metrics: ['1.5 GHz + 2.4 GHz', 'S11: −23.4 dB'],
    tags: ['CST Studio', 'Dual-Band', 'GPS', 'WLAN'],
    gallery: [
      {
        src: '/projects/dualband/element-geometry.jpeg',
        caption:
          'Single U-slot patch element on a grounded substrate with microstrip feed line.',
      },
      {
        src: '/projects/dualband/s11-element.jpeg',
        caption:
          'Single-element S1,1 showing dual resonances at 1.5 GHz (−23.4 dB) and 2.43 GHz (−10.6 dB).',
      },
      {
        src: '/projects/dualband/array-geometry.jpeg',
        caption:
          'Two-element U-slot array sharing a common ground plane and feed, with the u/v/w coordinate frame.',
      },
      {
        src: '/projects/dualband/s11-array.jpeg',
        caption:
          'Array S1,1 confirming the dual-band response at 1.5 GHz (−13.2 dB) and 2.45 GHz (−10.9 dB).',
      },
    ],
  },
  {
    image: '/projects/stm32-ble/render-3d.jpeg',
    title: 'STM32WB55 BLE Module',
    desc: 'Wireless BLE module built on a dense 4-layer PCB stackup in KiCad, integrating an STM32WB55, USB-C, and an on-board 2.4 GHz RF matching network.',
    metrics: ['4-Layer PCB', 'KiCad'],
    tags: ['STM32WB55', 'BLE', 'KiCad'],
    galleryLabel: 'View PCB gallery',
    gallery: [
      {
        src: '/projects/stm32-ble/render-3d.jpeg',
        caption:
          'KiCad 3D viewer render of the assembled BLE module with USB-C, RF section, and BOOT button.',
      },
      {
        src: '/projects/stm32-ble/layout-2d.jpeg',
        caption:
          'KiCad PCB editor layout showing the dense routing across the 4-layer stackup (233 pads, 154 vias, 265 tracks).',
      },
    ],
  },
  {
    image: '/projects/stm32-devboard/render-3d.jpeg',
    title: 'STM32 Development Board',
    desc: 'Full-featured development board designed in Altium Designer, breaking out an STM32 MCU with SWD debug header, micro-USB, and a GPIO expansion connector.',
    metrics: ['4-Layer PCB', 'Altium Designer'],
    tags: ['STM32', 'Altium', 'PCB Design'],
    galleryLabel: 'View PCB gallery',
    gallery: [
      {
        src: '/projects/stm32-devboard/render-3d.jpeg',
        caption:
          'Altium 3D render of the STM32 development board with SWD header, micro-USB, GPIO FPC connector, crystal, and AMS LDO regulator.',
      },
      {
        src: '/projects/stm32-devboard/layout-2d.jpeg',
        caption:
          'Altium 2D PCB layout showing the copper routing around the STM32, SWD, USB, and GPIO sections with mounting holes.',
      },
    ],
  },
  {
    image: '/metamaterial/schematic-copper-patch-substrate.jpeg',
    title: 'Metamaterial Absorber Research',
    desc: 'Research on GHz and THz metamaterial absorbers for electromagnetic sensing and absorption applications, designed and simulated in CST Studio Suite.',
    metrics: ['GHz + THz', 'Near-Unity Absorption'],
    tags: [
      'Metamaterials',
      'CST Studio Suite',
      'THz Sensing',
      'Electromagnetic Absorbers',
    ],
    galleryLabel: 'View research figures',
    gallery: [
      {
        src: '/metamaterial/schematic-copper-patch-substrate.jpeg',
        caption:
          'Labeled unit-cell schematic of the metamaterial absorber: a patterned copper patch resonator on an FR4 substrate backed by a full copper backplane, with the L × W footprint marked.',
      },
      {
        src: '/metamaterial/schematic-unit-cell-dimensions.jpeg',
        caption:
          'Parametric layout of the multi-resonant resonator showing the concentric octagonal and square rings with the full set of optimized dimension variables (a, b, c, d, e, f, g, i, j, k, l, w, s, h).',
      },
      {
        src: '/metamaterial/cst-emon-unique-spiral.png',
        caption:
          'CST Studio Suite unit cell of a concentric square-spiral resonator between the periodic boundary planes used for the absorptivity simulation.',
      },
      {
        src: '/metamaterial/cst-high-q-absorber.png',
        caption:
          'High-Q absorber model: 3D view of the concentric square-spiral resonator on the dielectric substrate over a metallic ground plane.',
      },
      {
        src: '/metamaterial/cst-microwave-sensor-star.png',
        caption:
          'Microwave sensor resonator with a concentric-square frame and radiating star elements, sized to a 19 mm unit cell.',
      },
      {
        src: '/metamaterial/cst-circle-diamond-loops.png',
        caption:
          'Four-diamond-loop resonator design ("circle shape") on a dielectric patch with two excitation ports for the microwave-band study.',
      },
      {
        src: '/metamaterial/cst-dumbbell-resonator.png',
        caption:
          'Dumbbell / H-shaped resonator unit cell ("unique sensor") modeled between the boundary planes for a sensing absorber.',
      },
      {
        src: '/metamaterial/cst-crescent-resonator.png',
        caption:
          'Crescent-and-star resonator unit cell on a dielectric substrate, evaluated for multi-band electromagnetic absorption.',
      },
      {
        src: '/metamaterial/cst-polarization-metasurface.png',
        caption:
          'Polarization-transferring metasurface for the X, C, and K bands, featuring a rotated split-ring / chevron resonator.',
      },
      {
        src: '/metamaterial/cst-thz-diamond-cross.png',
        caption:
          'Terahertz absorber (µm / THz units): interlocking diamond-and-cross gold resonator on a thin dielectric slab.',
      },
      {
        src: '/metamaterial/cst-final-thz-resonator.png',
        caption:
          'Final THz metamaterial design: interlocking cross/diamond resonator array patterned on the substrate for near-unity terahertz absorption.',
      },
      {
        src: '/metamaterial/cst-ring-resonator-mzi.png',
        caption:
          'THz ring-resonator / Mach–Zehnder waveguide structure explored for resonant terahertz filtering and sensing.',
      },
      {
        src: '/metamaterial/sensor-model-thickness.png',
        caption:
          'Biosensor model and thickness view: the resonator and sensing layer sit on a 2 mm FR4 substrate.',
      },
      {
        src: '/metamaterial/thz-cancer-sensing-workflow.png',
        caption:
          'THz metamaterial biosensing workflow — a terahertz source illuminates the sensor chip holding the tissue sample, and the spectrometric response is classified as normal vs. cancer cells.',
      },
    ],
  },
  {
    image: '/projects/thz-biosensor/sensing-workflow.png',
    title: 'THz Metamaterial Biosensor',
    desc: 'Machine-learning-assisted terahertz metamaterial biosensor that discriminates cancerous from normal breast tissue via its terahertz spectral response.',
    metrics: ['ML Assisted', 'Cancer Detection'],
    tags: ['THz', 'Metamaterial', 'CST Studio Suite'],
    galleryLabel: 'View sensing concept',
    gallery: [
      {
        src: '/projects/thz-biosensor/sensing-workflow.png',
        caption:
          'Sensing workflow: a THz source illuminates the metamaterial chip (gold split-ring resonators, sample layer, coverslip) holding the tissue sample, and the optical probe feeds a spectrometric system that converts the response to an electrical signal for ML classification of normal vs. cancer cells.',
      },
    ],
  },
  {
    image: '/projects/rocket-ignition/prototype.jpg',
    title: 'Wireless Rocket Ignition System',
    desc: 'Remote wireless ignition and control system for rocket testing, built around an Arduino and RF transceiver on a custom perfboard inside a protective enclosure.',
    metrics: ['Wireless Control', 'Aerospace'],
    tags: ['Embedded', 'RF Link', 'Aerospace'],
    galleryLabel: 'View prototype',
    gallery: [
      {
        src: '/projects/rocket-ignition/prototype.jpg',
        caption:
          'Bench prototype of the wireless ignition controller: Arduino and RF transceiver on a perfboard in an enclosure, wired to the ignition leads.',
      },
    ],
  },
  {
    image: '/projects/rogers-patch/geometry.png',
    title: 'Dual-Band Rogers RT5880 Patch Antenna',
    desc: 'Single-element gain-enhanced dual-band microstrip patch antenna engineered on a 3.175 mm low-loss Rogers RT5880 substrate, integrating chamfered edges, U-slot loading, and a Defected Ground Structure (DGS) to achieve high single-element gain across GPS L1 (1.58 GHz) and WLAN (2.44 GHz) bands.',
    metrics: ['Gain: 7.17 dBi', 'Directivity: 7.72 dBi', 'VSWR: 1.05', 'Return Loss: −32.39 dB'],
    tags: ['CST Studio', 'Single-Element Gain Enhanced', 'Chamfer & DGS'],
    gallery: [
      {
        src: '/projects/rogers-patch/geometry.png',
        caption: 'CST Studio 3D geometry of the inset-fed U-slot patch antenna on Rogers RT5880.',
      },
      {
        src: '/projects/rogers-patch/s11.png',
        caption: 'S11 return loss with dual resonances at 1.576 GHz (−32.387 dB) and 2.448 GHz (−34.259 dB).',
      },
      {
        src: '/projects/rogers-patch/vswr.png',
        caption: 'VSWR response with markers of 1.0532 at 1.576 GHz and 1.0454 at 2.448 GHz.',
      },
      {
        src: '/projects/rogers-patch/gain-3d.png',
        caption: '3D realized gain pattern at 1.576 GHz, with a peak gain of 7.17 dBi.',
      },
      {
        src: '/projects/rogers-patch/directivity-3d.png',
        caption: '3D directivity pattern at 1.576 GHz, with a peak directivity of 7.72 dBi.',
      },
    ],
  },
]

function Lightbox({
  gallery,
  title,
  details,
  onClose,
}: {
  gallery: GalleryItem[]
  title: string
  details?: ProjectDetail[]
  onClose: () => void
}) {
  const [index, setIndex] = useState(0)

  const next = useCallback(
    () => setIndex((i) => (i + 1) % gallery.length),
    [gallery.length],
  )
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + gallery.length) % gallery.length),
    [gallery.length],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [next, prev, onClose])

  const current = gallery[index]

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} simulation results`}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute right-4 top-4 z-20 rounded-full border border-border bg-card/80 p-2 text-muted-foreground transition-colors hover:text-foreground"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className={`flex w-full max-w-4xl flex-col items-center ${
          details?.length ? 'max-h-[calc(100dvh-2rem)] overflow-y-auto py-4' : ''
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {details && details.length > 0 && (
          <details className="mb-5 w-full max-w-3xl rounded-xl border border-border bg-card/60 px-4 py-3 text-left">
            <summary className="cursor-pointer text-sm font-medium text-foreground">
              Detailed specifications &amp; highlights
            </summary>
            <div className="mt-4 flex max-h-56 flex-col gap-4 overflow-y-auto pr-2">
              {details.map((group) => (
                <section key={group.heading}>
                  <h3 className="text-sm font-semibold text-foreground">{group.heading}</h3>
                  <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </details>
        )}
        <div className="relative flex w-full items-center justify-center">
          <button
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-0 z-10 -translate-x-1 rounded-full border border-border bg-card/80 p-2 text-muted-foreground transition-colors hover:text-foreground sm:-translate-x-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="glass gradient-border relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-card">
            {current.type === 'video' ? (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                playsInline
                className="absolute inset-0 h-full w-full object-contain p-2"
              />
            ) : (
              <Image
                src={current.src || '/placeholder.svg'}
                alt={current.caption}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-contain p-2"
              />
            )}
          </div>

          <button
            onClick={next}
            aria-label="Next image"
            className="absolute right-0 z-10 translate-x-1 rounded-full border border-border bg-card/80 p-2 text-muted-foreground transition-colors hover:text-foreground sm:translate-x-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 max-w-2xl text-center text-sm text-pretty text-muted-foreground">
          <span className="font-mono text-xs text-primary">
            {index + 1} / {gallery.length}
          </span>{' '}
          — {current.caption}
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {gallery.map((item, i) => (
            <button
              key={item.src}
              onClick={() => setIndex(i)}
              aria-label={`View image ${i + 1}`}
              className={`relative h-12 w-16 overflow-hidden rounded-md border transition-colors ${
                i === index
                  ? 'border-primary'
                  : 'border-border opacity-60 hover:opacity-100'
              }`}
            >
              <Image
                src={
                  (item.type === 'video' ? item.poster : item.src) ||
                  '/placeholder.svg'
                }
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
              {item.type === 'video' && (
                <span className="absolute inset-0 flex items-center justify-center bg-background/40">
                  <Play className="h-4 w-4 text-foreground" fill="currentColor" />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ProjectsClient({ featuredProject }: { featuredProject?: Project }) {
  const [activeGallery, setActiveGallery] = useState<Project | null>(null)
  const displayedProjects = featuredProject
    ? [featuredProject, ...projects]
    : projects

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Engineering portfolio"
          description="Selected hardware, antenna, and simulation projects spanning RF, embedded systems, and biosensing."
        />

        <div className="-mt-6 mb-8 flex justify-center">
          <a
            href="/dual-band-antenna-demo.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-primary/45 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary shadow-md shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/75 hover:bg-primary/15 hover:shadow-lg hover:shadow-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Interactive EM Physics &amp; Blog
            <ExternalLink
              aria-hidden="true"
              className="h-3.5 w-3.5 opacity-70 transition-opacity group-hover:opacity-100"
            />
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 0.1}>
              <article className="glass gradient-border group flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  {project.gallery && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                      <Images className="h-3.5 w-3.5 text-primary" />
                      {project.gallery.length}{' '}
                      {project.gallery.length === 1 ? 'figure' : 'figures'}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-base font-semibold leading-snug text-balance">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.metrics.map((m) => (
                      <span
                        key={m}
                        className="rounded-lg bg-primary/15 px-2.5 py-1 font-mono text-xs text-primary"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-col gap-3 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-card/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.gallery && (
                      <button
                        onClick={() => setActiveGallery(project)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
                      >
                        <Images className="h-4 w-4" />
                        {project.galleryLabel ?? 'View simulation results'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeGallery?.gallery && (
        <Lightbox
          gallery={activeGallery.gallery}
          title={activeGallery.title}
          details={activeGallery.details}
          onClose={() => setActiveGallery(null)}
        />
      )}
    </section>
  )
}
