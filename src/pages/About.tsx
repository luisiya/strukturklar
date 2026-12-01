import { useT } from '../i18n'
import { Seo, personSchema } from '../lib/seo'
import { localePath } from '../lib/paths'
import { breadcrumbs } from '../lib/breadcrumbs'
import PageHeader from '../components/ui/PageHeader'
import Portrait from '../components/ui/Portrait'
import PageLink from '../components/ui/PageLink'
import Section from '../components/ui/Section'

const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="rounded border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft">
        {item}
      </li>
    ))}
  </ul>
)

interface Dated {
  period: string
  title: string
  subtitle?: string
  text?: string[] | string
}

interface Career {
  period: string
  org: string
  role: string
  text: string[]
}

// Year column on the left, entry on the right; stacks on small screens.
const Timeline = ({ items }: { items: Dated[] }) => (
  <ol className="mt-10 divide-y divide-line border-y border-line">
    {items.map((item) => (
      <li key={item.period + item.title} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
        <span className="text-sm font-semibold tabular-nums text-petrol sm:pt-0.5">{item.period}</span>
        <div className="max-w-prose">
          <p className="font-semibold leading-snug text-ink">{item.title}</p>
          {item.subtitle && <p className="mt-1 text-ink-soft">{item.subtitle}</p>}
          {item.text &&
            (Array.isArray(item.text) ? item.text : [item.text]).map((p) => (
              <p key={p} className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
        </div>
      </li>
    ))}
  </ol>
)

const About = () => {
  const { t, tm, lang } = useT()
  const crumbs = breadcrumbs(t, lang, 'about')

  return (
    <>
      <Seo
        lang={lang}
        path={localePath(lang, 'about')}
        title={t('meta.about.title')}
        description={t('meta.about.description')}
        breadcrumbs={crumbs}
        jsonLd={[personSchema]}
      />
      <PageHeader label={t('about.label')} title={t('about.heading')} breadcrumbs={crumbs} />

      <Section labelledBy="about-text">
        <div className="grid gap-12 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-20">
          <div className="mx-auto w-full max-w-[280px] md:mx-0 md:max-w-none">
            <Portrait alt={t('about.photoAlt')} />
          </div>
          <div>
            <h2 id="about-text" className="sr-only">
              {t('about.label')}
            </h2>
            <div className="max-w-prose space-y-5">
              {tm<string[]>('about.text').map((p) => (
                <p key={p} className="body text-[1.08rem]">
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-12 max-w-prose border-l-2 border-petrol pl-5 text-xl font-medium leading-snug">
              {t('about.keyPhrase')}
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="qualifications-heading" tone="surface">
        <h2 id="qualifications-heading" className="h2">
          {t('about.qualifications.heading')}
        </h2>
        <Timeline items={tm<{ period: string; text: string }[]>('about.qualifications.items').map((q) => ({ period: q.period, title: q.text }))} />
        <p className="mt-8 max-w-prose border-l-2 border-petrol pl-4 text-sm leading-relaxed text-ink-soft">
          {t('about.qualifications.zab')}
        </p>
      </Section>

      <Section labelledBy="career-heading">
        <h2 id="career-heading" className="h2">
          {t('about.career.heading')}
        </h2>
        <Timeline
          items={tm<Career[]>('about.career.items').map((c) => ({ period: c.period, title: c.org, subtitle: c.role, text: c.text }))}
        />
      </Section>

      <Section labelledBy="engagement-heading" tone="surface">
        <h2 id="engagement-heading" className="h2 max-w-3xl">
          {t('about.engagement.heading')}
        </h2>
        <p className="lead mt-5 max-w-3xl">{t('about.engagement.intro')}</p>
        <Timeline items={tm<Dated[]>('about.engagement.items')} />
      </Section>

      <Section labelledBy="focus-heading">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 id="focus-heading" className="h2">
              {t('about.focus.heading')}
            </h2>
            <p className="body mt-6">{t('about.focus.intro')}</p>
            <ul className="mt-5 max-w-prose space-y-2">
              {tm<string[]>('about.focus.items').map((item) => (
                <li key={item} className="flex gap-3 body">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-petrol" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-prose font-semibold">{t('about.focus.closing')}</p>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="label mb-4 text-ink-muted">{t('about.systemsHeading')}</h3>
              <Chips items={tm<string[]>('about.systems')} />
            </div>
            <div>
              <h3 className="label mb-4 text-ink-muted">{t('about.languagesHeading')}</h3>
              <p className="text-ink-soft">{tm<string[]>('about.languages').join(' · ')}</p>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <PageLink page="development" className="btn-secondary">
            {t('home.about.developmentCta')}
          </PageLink>
          <PageLink page="contact" className="btn-primary">
            {t('contact.cta')}
          </PageLink>
        </div>
      </Section>
    </>
  )
}

export default About
