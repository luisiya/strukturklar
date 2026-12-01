import type { ReactNode } from 'react'
import { useT } from '../i18n'
import { Seo } from '../lib/seo'
import { localePath } from '../lib/paths'
import { breadcrumbs } from '../lib/breadcrumbs'
import PageHeader from '../components/ui/PageHeader'
import Section from '../components/ui/Section'
import SectionHeader from '../components/ui/SectionHeader'
import PageLink from '../components/ui/PageLink'
import Badge from '../components/ui/Badge'

type Status = 'development' | 'preparation' | 'planned' | 'available'

interface Block {
  label: string
  status: Status
  heading: string
  text: string[]
  items?: string[]
  note?: string
  formatsHeading?: string
  cta?: string
}

// New programs, dates and cooperation offers are added to academy.programs in the i18n files.
interface Program {
  title: string
  text: string
  status: Status
  format?: string
  date?: string
}

const StatusBadge = ({ status }: { status: Status }) => {
  const { t } = useT()
  return <Badge tone={status === 'available' ? 'petrol' : 'ochre'}>{t(`academy.statusLabels.${status}`)}</Badge>
}

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-6 grid gap-x-8 gap-y-2 text-ink-soft sm:grid-cols-2">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-petrol" />
        {item}
      </li>
    ))}
  </ul>
)

const BlockInner = ({ id, block }: { id: string; block: Block }) => (
  <>
    <div className="flex flex-wrap items-center gap-3">
      <p className="label">{block.label}</p>
      <StatusBadge status={block.status} />
    </div>
    <h2 id={`${id}-heading`} className="h2 mt-4 max-w-3xl">
      {block.heading}
    </h2>
    <div className="mt-6 max-w-prose space-y-4">
      {block.text.map((p) => (
        <p key={p} className="body text-[1.05rem]">
          {p}
        </p>
      ))}
    </div>
    {block.formatsHeading && <h3 className="label mt-10 text-ink-muted">{block.formatsHeading}</h3>}
    {block.items && <List items={block.items} />}
    {block.note && <p className="mt-8 max-w-3xl text-sm text-ink-muted">{block.note}</p>}
  </>
)

const BlockSection = ({ id, block, tone, children }: { id: string; block: Block; tone?: 'surface'; children?: ReactNode }) => (
  <Section labelledBy={`${id}-heading`} tone={tone}>
    <BlockInner id={id} block={block} />
    {children}
  </Section>
)

const Academy = () => {
  const { t, tm, lang } = useT()
  const crumbs = breadcrumbs(t, lang, 'academy')
  const programs = tm<Program[]>('academy.programs')

  return (
    <>
      <Seo
        lang={lang}
        path={localePath(lang, 'academy')}
        title={t('meta.academy.title')}
        description={t('meta.academy.description')}
        breadcrumbs={crumbs}
      />
      <PageHeader label={t('academy.label')} title={t('academy.heading')} intro={t('academy.intro')} breadcrumbs={crumbs} />

      <Section labelledBy="academy-about-heading">
        <SectionHeader id="academy-about-heading" heading={t('academy.aboutHeading')} />
        <div className="mt-6 max-w-prose space-y-4">
          {tm<string[]>('academy.about').map((p) => (
            <p key={p} className="body text-[1.05rem]">
              {p}
            </p>
          ))}
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {tm<{ title: string; text: string }[]>('academy.directions').map((d) => (
            <div key={d.title} className="card p-6 sm:p-7">
              <h3 className="h3">{d.title}</h3>
              <p className="body mt-2">{d.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="programs-heading" tone="surface">
        <h2 id="programs-heading" className="h2">
          {t('academy.programsHeading')}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="card relative bg-paper p-6 transition-colors hover:border-ink/30 sm:p-7">
            <StatusBadge status={tm<Status>('program.status')} />
            <p className="label mt-4 text-ink-muted">{t('program.label')}</p>
            <h3 className="h3 mt-2">
              <PageLink page="program" className="after:absolute after:inset-0 hover:text-petrol">
                {t('program.heading')}
              </PageLink>
            </h3>
            <p className="body mt-3">{t('program.card.text')}</p>
            <span className="mt-5 inline-block text-sm font-medium text-petrol">{t('program.card.cta')} →</span>
          </article>
          {programs.map((p) => (
            <article key={p.title} className="card bg-paper p-6 sm:p-7">
              <StatusBadge status={p.status} />
              <h3 className="h3 mt-4">{p.title}</h3>
              {(p.date || p.format) && (
                <p className="mt-1 text-sm text-ink-muted">{[p.date, p.format].filter(Boolean).join(' · ')}</p>
              )}
              <p className="body mt-3">{p.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <BlockSection id="topics" block={tm<Block>('academy.topics')} />
      <BlockSection id="future" block={tm<Block>('academy.future')} tone="surface" />

      <BlockSection id="teaching" block={tm<Block>('academy.teaching')}>
        <PageLink page="contact" className="btn-primary mt-10">
          {t('academy.teaching.cta')}
        </PageLink>
      </BlockSection>

      <BlockSection id="workshop" block={tm<Block>('academy.workshop')} tone="surface">
        <PageLink page="workshop" className="btn-secondary mt-10">
          {t('academy.workshop.cta')}
        </PageLink>
      </BlockSection>
    </>
  )
}

export default Academy
