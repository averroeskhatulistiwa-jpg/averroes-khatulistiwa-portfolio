import { useParams } from 'react-router-dom'
import ProjectDetail from '../components/ProjectDetail'
import { projects } from '../data/projects'
import { useLanguage } from '../i18n'

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const { t } = useLanguage()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <p className="bg-cream px-6 py-24 text-center text-secondary">
        {t.projectDetail.notFound}
      </p>
    )
  }

  return <ProjectDetail project={project} />
}
