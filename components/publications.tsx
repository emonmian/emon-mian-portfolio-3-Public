import { BookOpen, Clock, ExternalLink, FileText } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { Button, buttonVariants } from '@/components/ui/button'
import { cms } from '@/lib/cms'

const journals = [
  {
    title: 'Explainable Machine Learning Assisted Terahertz Metamaterial Absorber for Multi-Cancer Cell Bio-sensing',
    researchArea: 'THz Biosensing • Metamaterials • Electromagnetic Sensing',
    published: true,
    journal: 'Next Chemical Engineering (Elsevier)',
    details: 'Volume 3, Article 100124 (December 2026)',
    doi: '10.1016/j.nxcen.2026.100124',
    publicationUrl: 'https://www.sciencedirect.com/science/article/pii/S3050724326001051?via%3Dihub',
  },
  {
    title: 'Numerical Investigation of Optoelectronic Performance Limits in Lead-Free (FA)₀.₅(MA)₀.₅SnI₃ Perovskite Solar Cells Using SCAPS-1D',
    researchArea: 'Perovskite Solar Cells • SCAPS-1D • Photovoltaics',
    published: true,
    journal: 'Optical and Quantum Electronics (Springer Nature)',
    details: 'Volume 58, Article 516 (2026)',
    doi: '10.1007/s11082-026-09102-w',
    publicationUrl: 'https://link.springer.com/article/10.1007/s11082-026-09102-w',
  },
]

const conferences = [
  {
    title: 'Multi-Resonant Metamaterial Absorber for C & X Bands',
    venue: '2025 International Conference on Electrical, Computer and Communication Engineering (ECCE 2025)',
    location: 'Chittagong, Bangladesh',
    year: '2025',
  },
  {
    title: 'Bacteriophage Virus Shape Tuneable Microwave Metamaterial Absorber for S & C Band Applications',
    venue: '27th International Conference on Computer and Information Technology (ICCIT 2025)',
    location: 'Bangladesh',
    year: '2025',
  },
  {
    title: 'A Machine Learning Approach for Accurate RMSD Estimation',
    venue: '2nd International Conference on Next-Generation Computing, IoT and Machine Learning (NGCIML 2025)',
    location: 'Bangladesh',
    year: '2025',
  },
  {
    title: 'Lead-Free Bilayer Perovskite Solar Cell Optimization',
    venue: 'Conference Publication',
    location: 'Dhaka, Bangladesh',
    year: '2025',
  },
]

export async function Publications() {
  const manuscriptEntry = await cms.getEntry(
    'manuscripts',
    'cma-77ghz-mmwave-patch-array-aerospace-shm',
  )
  const manuscript = manuscriptEntry?.data

  return (
    <section id="publications" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Publications"
          title="Research contributions"
          description="Peer-reviewed publications across metamaterials, biosensing, and photovoltaics."
        />

        <div className="space-y-12">
          {/* Journal Articles Section */}
          <div>
            <Reveal className="mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <h3 className="font-heading text-lg font-semibold">
                Journal Articles
              </h3>
            </Reveal>
            <p className="mb-4 text-sm text-muted-foreground">
              Journal articles in terahertz metamaterials, biosensing, and photovoltaic devices.
            </p>
            <div className="space-y-3">
              {journals.map((pub, i) => (
                <Reveal key={pub.title} delay={i * 0.08}>
                  <article className="glass gradient-border group rounded-2xl p-5 transition-all hover:shadow-lg">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <h4 className="flex-1 font-heading text-base font-semibold leading-snug text-foreground">
                        {pub.title}
                      </h4>
                      <span
                        className={`mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs ${
                          pub.published
                            ? 'bg-chart-4/15 text-chart-4'
                            : 'bg-accent/15 text-accent-foreground'
                        }`}
                      >
                        {pub.published ? 'Published' : 'Submitted'}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground/75">
                      {pub.researchArea}
                    </p>
                    {pub.journal && (
                      <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
                        <p>
                          {pub.journal}
                          <span className="px-1.5 text-muted-foreground/60">•</span>
                          {pub.details}
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <p className="font-mono text-xs text-muted-foreground/75">
                            DOI: {pub.doi}
                          </p>
                          {pub.publicationUrl && (
                            <Button asChild size="sm" variant="outline">
                              <a
                                href={pub.publicationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink data-icon="inline-start" />
                                View Publication
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Conference Papers Section */}
          <div>
            <Reveal className="mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="font-heading text-lg font-semibold">
                Conference Papers
              </h3>
            </Reveal>
            <p className="mb-4 text-sm text-muted-foreground">
              Peer-reviewed conference publications across metamaterials, machine learning, and photovoltaics.
            </p>
            <div className="space-y-3">
              {conferences.map((pub, i) => (
                <Reveal key={pub.title} delay={i * 0.08}>
                  <article className="glass gradient-border group rounded-2xl p-5 transition-all hover:shadow-lg">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <h3 className="flex-1 font-heading text-base font-semibold leading-snug text-foreground">
                        {pub.title}
                      </h3>
                      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 font-mono text-xs text-primary">
                        Published
                      </span>
                    </div>
                    <p className="mb-1 text-sm text-muted-foreground">
                      {pub.venue}
                    </p>
                    <p className="text-xs text-muted-foreground/75">
                      {pub.location} • {pub.year}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Manuscripts in Preparation Section */}
          <div>
            <Reveal className="mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <h3 className="font-heading text-lg font-semibold">
                Manuscripts in Preparation
              </h3>
            </Reveal>
            <p className="mb-4 text-sm text-muted-foreground">
              Ongoing research manuscripts currently under active development and refinement.
            </p>
            {manuscript?.status === 'in-preparation' && (
              <Reveal>
                <article className="glass gradient-border group rounded-2xl p-5 transition-all hover:shadow-lg">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h4 className="flex-1 font-heading text-base font-semibold leading-snug text-foreground">
                      {manuscript.title}
                    </h4>
                    <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-chart-5/30 bg-chart-5/15 px-2.5 py-1 font-mono text-xs text-chart-5">
                      In Preparation
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground/75">
                    {manuscript.topicTags.join(' • ')}
                  </p>
                  <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
                    <p>{manuscript.venueLine}</p>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono text-xs text-muted-foreground/75">
                        {manuscript.statusLine}
                      </p>
                      <a
                        className={buttonVariants({ size: 'sm', variant: 'outline' })}
                        href={manuscript.manuscriptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink data-icon="inline-start" />
                        View Manuscript
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
