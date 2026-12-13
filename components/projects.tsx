import { cms } from '@/lib/cms'
import { ProjectsClient, type Project } from '@/components/projects-client'

const FEATURED_PROJECT_SLUG = 'fabrication-ready-dual-band-u-slot-patch-antenna'

export async function Projects() {
  const entry = await cms.getEntry('projects', FEATURED_PROJECT_SLUG)
  const data = entry?.data

  const featuredProject: Project | undefined =
    data?.status === 'published'
      ? {
          image: data.image,
          title: data.title,
          desc: data.desc,
          metrics: data.metrics,
          tags: data.tags,
          gallery: data.gallery,
          galleryLabel: data.galleryLabel,
          details: data.specifications,
        }
      : undefined

  return <ProjectsClient featuredProject={featuredProject} />
}
