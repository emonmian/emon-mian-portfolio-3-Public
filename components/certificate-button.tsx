'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Award, ExternalLink, X } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'

type CertificateButtonProps = {
  src: string
  title: string
  width: number
  height: number
}

export function CertificateButton({
  src,
  title,
  width,
  height,
}: CertificateButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const closeViewer = () => setIsOpen(false)

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className={buttonVariants({ size: 'sm', variant: 'outline' })}
      >
        <Award data-icon="inline-start" />
        View Certificate
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm"
          onClick={closeViewer}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={`${title} certificate`}
            className="relative flex max-h-[95vh] w-full max-w-5xl flex-col items-center gap-4 overflow-y-auto rounded-2xl border border-border bg-card p-4 sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close certificate viewer"
              onClick={closeViewer}
              className={`${buttonVariants({ size: 'icon', variant: 'outline' })} absolute right-4 top-4 z-10`}
            >
              <X />
            </button>

            <Image
              src={src}
              alt={`${title} certificate`}
              width={width}
              height={height}
              sizes="(max-width: 768px) 92vw, 1200px"
              className="h-auto max-h-[85vh] max-w-full w-auto object-contain"
            />

            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: 'sm', variant: 'outline' })}
            >
              <ExternalLink data-icon="inline-start" />
              Open in a new tab
            </a>
          </section>
        </div>
      )}
    </>
  )
}
