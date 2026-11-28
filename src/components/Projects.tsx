import { useLanguage } from '../i18n'
import { projects } from '../data/projects'
import SectionHeader from './motion/SectionHeader'
import ProjectTile from './ProjectTile'

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects" className="bg-paper pb-24 pt-36 md:pb-36 md:pt-44">
      <div className="container-page">
        <SectionHeader index="02" label={t.projects.eyebrow} title={t.home.portfolioHeadline} />
        <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-2 md:gap-y-24">
          {projects.map((project, index) => (
            <ProjectTile
              key={project.slug}
              project={project}
              index={index}
              className={index % 2 === 1 ? 'md:mt-28' : ''}
              aspect="aspect-[4/5]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
