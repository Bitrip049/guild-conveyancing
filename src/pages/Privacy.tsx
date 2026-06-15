import Seo from '@/components/Seo'
import PageHero from '@/components/PageHero'
import Section from '@/components/ui/Section'
import { site } from '@/data/site'

const sections = [
  {
    title: '1. Introduction',
    body: [
      'Guild Conveyancing is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you engage our conveyancing services or use our website.',
      'By using our services, you consent to the practices described in this policy.',
    ],
  },
  {
    title: '2. Information We Collect',
    body: [
      'We collect personal information necessary to provide our conveyancing services, including your name, contact details, identification documents, property details, and financial information relevant to your transaction.',
      'We also collect information automatically when you visit our website, such as your IP address, browser type, and pages visited, to improve our services.',
    ],
  },
  {
    title: '3. How We Use Your Information',
    body: [
      'We use your information to provide conveyancing services, prepare and review legal documents, conduct searches, communicate with you and other parties to your transaction, comply with our legal and regulatory obligations, and process settlement through PEXA.',
    ],
  },
  {
    title: '4. Disclosure of Information',
    body: [
      'We may disclose your information to relevant third parties as required to complete your transaction, including government agencies, land registries, financial institutions, the other party’s representatives, and the PEXA platform.',
      'We do not sell your personal information to third parties.',
    ],
  },
  {
    title: '5. Data Security',
    body: [
      'We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, loss, or misuse. Our digital tools use secure, encrypted connections.',
    ],
  },
  {
    title: '6. Your Rights',
    body: [
      'You have the right to access the personal information we hold about you, request corrections, and ask questions about how your information is handled. To exercise these rights, please contact us using the details below.',
    ],
  },
  {
    title: '7. Contact Us',
    body: [
      `If you have any questions about this Privacy Policy or our privacy practices, please contact us at ${site.email} or call ${site.phone}.`,
    ],
  },
]

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Guild Conveyancing is committed to protecting your personal information. Read our Privacy Policy to understand how we collect, use, and safeguard your data."
      />

      <PageHero
        overline="Legal"
        title="Privacy Policy"
        intro="Guild Conveyancing is committed to protecting your personal information."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <Section tone="cream">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-wide text-rose-600">
            Last updated: June 2026
          </p>
          <div className="mt-8 space-y-10">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-serif text-2xl font-semibold text-navy-800">{s.title}</h2>
                <div className="mt-4 space-y-4">
                  {s.body.map((p, i) => (
                    <p key={i} className="text-pretty leading-relaxed text-slate">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
