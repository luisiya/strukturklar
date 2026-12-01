import { useT } from '../i18n'
import { Seo } from '../lib/seo'
import { localePath } from '../lib/paths'
import PageHeader from '../components/ui/PageHeader'
import Section from '../components/ui/Section'
import PageLink from '../components/ui/PageLink'
import Badge from '../components/ui/Badge'

interface ModelLink {
  title: string
  model: string
  text: string
}

// "Beruflich ankommen": a program page inside the Akademie section.
const Program = () => {
  const { t, tm, lang } = useT()
  const crumbs = [
    { name: t('nav.home'), path: localePath(lang) },
    { name: t('nav.academy'), path: localePath(lang, 'academy') },
    { name: t('nav.program'), path: localePath(lang, 'program') },
  ]
  const process = tm<{ title: string; question: string }[]>('program.process')

  return (
    <>
      <Seo
        lang={lang}
        path={localePath(lang, 'program')}
        title={t('meta.program.title')}
        description={t('meta.program.description')}
        breadcrumbs={crumbs}
      />
      <PageHeader label={t('program.label')} title={t('program.heading')} intro={t('program.subheading')} breadcrumbs={crumbs} />

      <Section labelledBy="idea-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="idea-heading" className="h2">
                {t('program.ideaHeading')}
              </h2>
              <Badge tone="ochre">{t(`academy.statusLabels.${t('program.status')}`)}</Badge>
            </div>
            <div className="mt-6 space-y-4">
              {tm<string[]>('program.idea').map((p) => (
                <p key={p} className="body text-[1.05rem]">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="card self-start p-6 sm:p-8">
            <p className="label text-ink-muted">{t('program.questionLabel')}</p>
            <p className="mt-4 text-xl font-medium leading-snug">{t('program.question')}</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="contents-heading" tone="surface">
        <h2 id="contents-heading" className="h2">
          {t('program.contentsHeading')}
        </h2>
        <ul className="mt-8 grid gap-x-8 gap-y-2 text-ink-soft sm:grid-cols-2">
          {tm<string[]>('program.contents').map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-petrol" />
              {item}
            </li>
          ))}
        </ul>
        <h2 className="h3 mt-16">{t('program.processHeading')}</h2>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {process.map((step, i) => (
            <li key={step.title} className="bg-paper p-6">
              <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-petrol">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{step.question}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="models-link-heading">
        <h2 id="models-link-heading" className="h2 max-w-3xl">
          {t('program.modelsHeading')}
        </h2>
        <p className="lead mt-5 max-w-3xl">{t('program.modelsIntro')}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tm<ModelLink[]>('program.models').map((m) => (
            <div key={m.title} className="card p-6">
              <h3 className="font-semibold">
                {m.model ? (
                  <PageLink page="models" slug={m.model} className="link">
                    {m.title}
                  </PageLink>
                ) : (
                  m.title
                )}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{m.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-ink-soft">{t('program.modelsNote')}</p>
        <PageLink page="models" className="btn-secondary mt-8">
          {t('program.modelsCta')}
        </PageLink>
      </Section>

      <Section labelledBy="audience-heading" tone="surface">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card bg-paper p-6 sm:p-7">
            <h2 id="audience-heading" className="h3">
              {t('program.audienceHeading')}
            </h2>
            <p className="body mt-3">{t('program.audience')}</p>
          </div>
          <div className="card bg-paper p-6 sm:p-7">
            <h2 className="h3">{t('program.goalHeading')}</h2>
            <p className="body mt-3">{t('program.goal')}</p>
          </div>
        </div>
        <p className="mx-auto mt-14 max-w-3xl text-center text-xl font-medium leading-snug sm:text-2xl">
          {t('program.closing')}
        </p>
        <div className="mx-auto mt-10 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-muted">
          {tm<string[]>('program.notes').map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <PageLink page="contact" className="btn-primary">
            {t('program.cta')}
          </PageLink>
          <PageLink page="academy" className="btn-secondary">
            {t('nav.academy')}
          </PageLink>
        </div>
      </Section>
    </>
  )
}

export default Program
