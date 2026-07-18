import Head from 'next/head';
import GilderCashLanding from '../gilder-cash-landing';

export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Gilder Cash & Associates',
    description: 'Professional CPA and accounting services in Santa Clarita Valley, California.',
    email: 'swatson@gildercash.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Santa Clarita',
      addressRegion: 'CA',
      addressCountry: 'US'
    },
    areaServed: ['Santa Clarita', 'Valencia', 'Stevenson Ranch', 'Canyon Country'],
  };

  return (
    <>
      <Head>
        <title>Gilder Cash & Associates | CPA & Accounting Services Santa Clarita Valley, CA</title>
        <meta name="description" content="Professional CPA services in Santa Clarita Valley. Tax preparation, audits, bookkeeping, payroll and business consulting. Local expertise you can trust." />
        <meta name="keywords" content="CPA Santa Clarita, accountant Santa Clarita Valley, tax preparation Santa Clarita, bookkeeping, business consulting, Valencia CA" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Gilder Cash & Associates | Santa Clarita CPA" />
        <meta property="og:description" content="Expert accounting, tax planning and business consulting for Santa Clarita businesses." />
        <meta property="og:type" content="business.business" />
        <link rel="canonical" href="https://gildercash.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <GilderCashLanding />
    </>
  );
}
