import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '../i18n'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-cream px-6 py-24">
      <div className="text-center">
        <p className="font-mono text-6xl font-bold text-accent-primary/30">404</p>
        <h1 className="mt-4 font-heading text-3xl font-bold text-primary md:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-secondary">{t.notFound.message}</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-primary px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.notFound.backHome}
        </Link>
      </div>
    </section>
  )
}
