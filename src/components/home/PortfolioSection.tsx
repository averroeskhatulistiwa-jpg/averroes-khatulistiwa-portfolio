import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n'
import { projects } from '../../data/projects'
import SectionHeader from '../motion/SectionHeader'
import ProjectTile from '../ProjectTile'
import Magnetic from '../motion/Magnetic'

/** Bento rhythm: wide, tall, tall, wide, full. */
const layout = [
  { className: 'md:col-span-7', aspect: 'aspect-[4/3]' },
  { className: 'md:col-span-5 md:mt-32', aspect: 'aspect-[4/5]' },
  { className: 'md:col-span-5', aspect: 'aspect-[4/5]' },
  { className: 'md:col-span-7 md:mt-32', aspect: 'aspect-[4/3]' },
  { className: 'md:col-span-8 md:col-start-3', aspect: 'aspect-[16/10]' },
]

export default function PortfolioSection() {
  const { t } = useLanguage()

  return (
    <section id="portfolio" className="bg-paper py-24 md:py-36">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader index="02" label={t.home.portfolioLabel} title={t.home.portfolioHeadline} />
          <Magnetic>
            <Link to="/projects" className="btn-ghost">
              {t.home.viewAllProjects}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Magnetic>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-12 md:gap-y-24">
          {projects.map((project, index) => (
            <ProjectTile
              key={project.slug}
              project={project}
              index={index}
              className={layout[index % layout.length].className}
              aspect={layout[index % layout.length].aspect}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
