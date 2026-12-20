import type { Metadata, Viewport } from 'next';
import { Nav } from '@/components/blocks/Nav';
import { Footer } from '@/components/blocks/Footer';
import { RevealOnScroll } from '@/components/util/RevealOnScroll';
import { ErpFinalCtaSection, ErpHero, ErpSteps, ErpWhyGrid } from '@/components/blocks/ErpSections';
import { ErpFaq } from '@/components/blocks/ErpFaq';
import {
  SecCardsSection,
  SecConnectSection,
  SecDefinitionSection,
  SecListSection,
  SecTableSection,
} from '@/components/blocks/SecSections';
import { SecAssessmentVisual } from '@/components/blocks/SecHeroVisuals';
import {
  SEC_ASSESSMENT_PATH,
  SEC_PILLAR_PATH,
  secAsmCta,
  secAsmDefinition,
  secAsmFaq,
  secAsmFaqHead,
  secAsmHero,
  secAsmNext,
  secAsmReceive,
  secAsmReceiveHead,
  secAsmScope,
  secAsmScopeHead,
  secAsmSteps,
  secAsmStepsHead,
  secAsmTiers,
  secAsmTiersHead,
  secAsmWhatHead,
  secAsmWhy,
  secAsmWhyHead,
} from '@/config/keyob-security';
import { siteConfig, defaultOgImages, defaultTwitterImages } from '@/config/site.config';

const TITLE = 'AI Security Assessment Australia | SME & Corporate Scopes';
const DESCRIPTION =
  'A fixed-scope review of where your business is exposed to attack and where its own AI systems create risk, ranked by consequence. Essential for SME, Assurance for corporate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}${SEC_ASSESSMENT_PATH}` },
  openGraph: {
    type: 'website',
    title: 'AI Security Assessment — KEYOB',
    description: 'You cannot protect what nobody has mapped. One to three weeks, fixed scope.',
    url: `${siteConfig.url}${SEC_ASSESSMENT_PATH}`,
    images: defaultOgImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Security Assessment — KEYOB',
    description: 'You cannot protect what nobody has mapped.',
    images: defaultTwitterImages,
  },
};

export const viewport: Viewport = {
  themeColor: '#07101E',
};

const serviceLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'AI Security Assessment',
  name: 'AI Security Assessment',
  provider: { '@type': 'Organization', name: 'KEYOB', url: siteConfig.url },
  areaServed: { '@type': 'Country', name: 'Australia' },
  description: DESCRIPTION,
  url: `${siteConfig.url}${SEC_ASSESSMENT_PATH}`,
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
    {
      '@type': 'ListItem',
      position: 3,
      name: 'AI Security Assessment',
      item: `${siteConfig.url}${SEC_ASSESSMENT_PATH}`,
    },
  ],
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: secAsmFaq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function AiSecurityAssessmentPage() {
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
      <div className="sec-page">
        <ErpHero hero={secAsmHero} visual={<SecAssessmentVisual />} />
        <main>
          <SecDefinitionSection head={secAsmWhatHead} def={secAsmDefinition} />
          <ErpWhyGrid head={secAsmWhyHead} items={secAsmWhy} />
          <SecListSection head={secAsmScopeHead} items={secAsmScope} />
          <SecCardsSection head={secAsmReceiveHead} items={secAsmReceive} />
          <ErpSteps head={secAsmStepsHead} steps={secAsmSteps} />
          <SecTableSection head={secAsmTiersHead} table={secAsmTiers} id="tiers" />
          <SecConnectSection data={secAsmNext} />
          <ErpFaq head={secAsmFaqHead} items={secAsmFaq} defaultOpen={null} />
          <ErpFinalCtaSection cta={secAsmCta} />
        </main>
      </div>
      <Footer />
    </>
  );
}
