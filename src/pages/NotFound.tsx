import Seo from '@/components/Seo'
import Container from '@/components/ui/Container'
import Icon from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import { Link } from 'react-router-dom'
import { services } from '@/data/content'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" />
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy-gradient py-32 text-white">
        <div className="bg-grid absolute inset-0 opacity-50" />
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-rose-500/15 blur-3xl" />
        <Container className="relative text-center">
          <span className="font-serif text-[8rem] font-semibold leading-none text-rose-300/90 sm:text-[10rem]">
            404
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">Page not found</h1>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-lg text-cream-200/85">
            The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/" size="lg" withArrow>
              Back to Home
            </Button>
            <Button to="/get-a-quote" variant="outline-light" size="lg">
              Get a Free Quote
            </Button>
          </div>

          <div className="mx-auto mt-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-cream-200/60">
              Popular pages
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={s.to}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm text-cream-100 transition-colors hover:border-rose-300 hover:text-rose-300"
                >
                  {s.title}
                  <Icon name="arrow-right" className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
