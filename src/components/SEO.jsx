/**
 * SEO - JSON-LD Structured Data for search engines
 * Implements Organization, LocalBusiness, WebSite schemas
 */
export default function SEO() {
  const baseUrl = 'https://lctech.co.in'
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LC Tech',
    url: baseUrl,
    logo: `${baseUrl}/favicon.svg`,
    description: 'LC Tech is a digital agency in Kharar, Mohali offering website development, app development, social media marketing and video editing services.',
    foundingDate: '2020',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-9306110677',
      contactType: 'customer service',
      email: 'info@lctech.co.in',
      areaServed: ['IN', 'Punjab', 'Chandigarh', 'Mohali'],
      availableLanguage: 'English, Hindi, Punjabi',
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
    },
    sameAs: [],
  }

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#localbusiness`,
    name: 'LC Tech',
    image: `${baseUrl}/og-image.jpg`,
    url: baseUrl,
    telephone: '+91-9306110677',
    email: 'info@lctech.co.in',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Near Bus Stand, Comrade Josh Road, Opp. Aar Kay Book Depot',
      addressLocality: 'Kharar',
      addressRegion: 'Mohali',
      addressRegionCode: 'PB',
      postalCode: '140301',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 30.7426,
      longitude: 76.6468,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    priceRange: '$$',
    description: 'Professional website development, app development, social media marketing and video editing in Kharar, Mohali. Serving businesses across Punjab and India.',
    areaServed: [
      { '@type': 'City', name: 'Mohali' },
      { '@type': 'City', name: 'Chandigarh' },
      { '@type': 'State', name: 'Punjab' },
      { '@type': 'Country', name: 'India' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'App Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Social Media Marketing' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Video Editing' } },
      ],
    },
  }

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: 'LC Tech',
    description: 'Website Development, App Development & Digital Marketing in Mohali, Punjab',
    publisher: { '@id': `${baseUrl}/#localbusiness` },
    inLanguage: 'en-IN',
  }

  // AggregateRating from client testimonials (helps rich snippets / star ratings in search)
  const aggregateRating = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#localbusiness`,
    name: 'LC Tech',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      bestRating: '5',
      worstRating: '1',
      ratingCount: '3',
      reviewCount: '3',
    },
  }

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(organization)}</script>
      <script type="application/ld+json">{JSON.stringify(localBusiness)}</script>
      <script type="application/ld+json">{JSON.stringify(website)}</script>
      <script type="application/ld+json">{JSON.stringify(aggregateRating)}</script>
    </>
  )
}
