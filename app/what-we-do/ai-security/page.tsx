import type { Metadata, Viewport } from 'next';
import { Nav } from '@/components/blocks/Nav';
import { Footer } from '@/components/blocks/Footer';
import { RevealOnScroll } from '@/components/util/RevealOnScroll';
import {
  ErpCompare,
  ErpFinalCtaSection,
  ErpHero,
  ErpSteps,
  ErpWhyGrid,
} from '@/components/blocks/ErpSections';
import { ErpFaq } from '@/components/blocks/ErpFaq';
import {
  SecCardsSection,
  SecConnectSection,
  SecDefinitionSection,
  SecListSection,
  SecTableSection,
} from '@/components/blocks/SecSections';
import { SecPillarVisual } from '@/components/blocks/SecHeroVisuals';
import {
  SEC_PILLAR_PATH,
  secAssessmentTeaser,
  secCompareHead,
  secCompareTable,
  secConnect,
  secCta,
  secDefinition,
  secDeliverables,
  secDeliverablesHead,
  secFaq,
  secFaqHead,
  secHero,
  secSigns,
  secSignsHead,
  secSteps,
  secStepsHead,
  secWhatHead,
  secWhy,
  secWhyHead,
} from '@/config/keyob-security';
import { siteConfig, defaultOgImages, defaultTwitterImages } from '@/config/site.config';

const TITLE = 'AI Security Australia | AI Risk Assessment & Cyber Defence';
const DESCRIPTION =
  'KEYOB assesses where your business is exposed to AI-driven attacks and to the AI tools and agents you already run, fixes what matters first and puts governance around it.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${SEC_PILLAR_PATH}` },
  openGraph: {
    type: 'website',
    title: 'AI Security, Governance & AI Risk — KEYOB',
    description:
      'AI made attackers faster. It also gave you more to defend. Assess, harden and govern both.',
    url: `${siteConfig.url}${SEC_PILLAR_PATH}`,
    images: defaultOgImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Security, Governance & AI Risk — KEYOB',
    description: 'AI made attackers faster. It also gave you more to defend.',
    images: defaultTwitterImages,
  },
};

export const viewport: Viewport = {
  themeColor: '#07101E',
};

const serviceLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'AI Security Assessment and Governance',
  name: 'AI Security, Governance & AI Risk',
  provider: { '@type': 'Organization', name: 'KEYOB', url: siteConfig.url },
  areaServed: { '@type': 'Country', name: 'Australia' },
  description: DESCRIPTION,
  url: `${siteConfig.url}${SEC_PILLAR_PATH}`,
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'What we do',
      item: `${siteConfig.url}/what-we-do`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Security, Governance & AI Risk',
      item: `${siteConfig.url}${SEC_PILLAR_PATH}`,
    },
  ],
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: secFaq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function AiSecurityPage() {
  return (
    <>
      <Nav />
      {[serviceLd, breadcrumbLd, faqLd].map((ld) => (
        <script
          key={ld['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <RevealOnScroll threshold={0.12} />
      <ErpHero hero={secHero} visual={<SecPillarVisual />} />
      <main className="sec-page">
        <SecDefinitionSection head={secWhatHead} def={secDefinition} />
        <ErpWhyGrid head={secWhyHead} items={secWhy} />
        <SecListSection head={secSignsHead} items={secSigns} />
        <SecCardsSection head={secDeliverablesHead} items={secDeliverables} />
        <ErpSteps head={secStepsHead} steps={secSteps} />
        <SecTableSection head={secCompareHead} table={secCompareTable} />
        <SecConnectSection data={secConnect} />
        <ErpCompare
          title={secAssessmentTeaser.title}
          body={secAssessmentTeaser.body}
          cta={secAssessmentTeaser.cta}
        />
        <ErpFaq head={secFaqHead} items={secFaq} />
        <ErpFinalCtaSection cta={secCta} />
      </main>
      <Footer />
    </>
  );
}
