import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Motion } from '@/components/Motion';
import { capabilities, site } from '@/data/site';
import { display, mono, text } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US', images: ['/og.png'] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0f1012' };

// Before first paint: hidden-until-revealed styles only apply when JS and motion are on, and the
// sun is placed at the visitor's hour (same math as src/lib/sun.ts) so it never jumps after load.
const flags = `(function(){var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');try{var q=new URLSearchParams(location.search).get('hour'),n=new Date(),h=q!==null&&!isNaN(+q)?+q:n.getHours()+n.getMinutes()/60,p=(h-6)/12,u=p>0&&p<1,a=u?Math.sin(Math.PI*p):-Math.min(Math.abs(p<0?p:p-1)*4,1)*0.35,x=u?p:(p<=0?0.04:0.96);d.style.setProperty('--sun-x',x.toFixed(4));d.style.setProperty('--sun-alt',a.toFixed(4));d.dataset.daylight=u?'up':'down'}catch(e){}})()`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#org`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/brand/logo-dark.png`,
  image: `${site.url}/og.png`,
  description: site.description,
  email: site.email,
  telephone: `+1-${site.phone}`,
  founder: { '@type': 'Person', name: site.founder },
  foundingDate: String(site.since),
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: 'US',
  sameAs: site.social.map((s) => s.href),
  knowsAbout: capabilities.map((c) => c.name),
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div id="curtain" aria-hidden="true"><div className="curtain__panel" /></div>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <Motion />
      </body>
    </html>
  );
}
