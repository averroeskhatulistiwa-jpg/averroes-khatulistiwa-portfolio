import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '../i18n'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-paper px-6 pb-24 pt-36">
      <div className="text-center">
        <p className="font-heading text-[8rem] italic leading-none text-ink/10">404</p>
        <h1 className="mt-4 display-heading text-4xl md:text-5xl">
          {t.notFound.title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-secondary">{t.notFound.message}</p>
        <Link
          to="/"
          className="btn-ink mt-8"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.notFound.backHome}
        </Link>
      </div>
    </section>
  )
}
