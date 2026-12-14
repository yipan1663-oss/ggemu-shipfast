import { createFileRoute } from '@tanstack/react-router'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { siteConfig } from '#/lib/site-config'

const contactSections = [
  {
    title: 'Email',
    body: `For questions about content, copyright, privacy, or partnerships, please email us at ${siteConfig.SITE_EMAIL}. We read every message and reply as soon as we can.`,
  },
  {
    title: 'Copyright and takedown requests',
    body: 'All game titles, artwork, and trademarks belong to their respective owners. This site is a nostalgic, browser-based way to discover and play classic games. If you are a rights holder and believe content on this site should be reviewed or removed, please email us with proof of ownership and the exact page URLs, and we will act promptly.',
  },
  {
    title: 'Content issues',
    body: 'If a game does not load, has wrong information, or behaves unexpectedly, tell us the game name, your browser, and what happened, and we will look into it.',
  },
]

export const Route = createFileRoute('/$locale/contact')({
  loader: () => getSeoOrigin(),
  head: ({ loaderData, params }) => ({
    links: loaderData
      ? getLocalizedSeoLinks({
          locale: normalizeLocale(params.locale),
          origin: loaderData,
          path: '/contact',
        })
      : undefined,
    meta: [
      { title: `Contact ${siteConfig.SITE_NAME}` },
      {
        name: 'description',
        content: `Contact ${siteConfig.SITE_NAME} about content, copyright, privacy, or partnership questions.`,
      },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
  const { locale } = Route.useParams()
  const lang = normalizeLocale(locale)

  return (
    <SiteLayout locale={lang}>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Contact
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight">
          Contact Us
        </h1>
        <p className="mt-5 text-base leading-7 text-base-content/70">
          {siteConfig.SITE_NAME} is a browser-based retro game site for GBA,
          NES, SNES, PS1, N64 and other classic platforms — no downloads,
          just open and play.
        </p>

        <div className="mt-10 space-y-6">
          {contactSections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-3 leading-7 text-base-content/70">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </SiteLayout>
  )
}
