import { site } from '@/data/site';

export const dynamic = 'force-static';

export function GET() {
  const [first, ...rest] = site.founder.split(' ');
  const vcf = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${rest.join(' ')};${first};;;`,
    `FN:${site.founder}`,
    `ORG:${site.name}`,
    'TITLE:Founder',
    `TEL;TYPE=CELL,VOICE:+1-${site.phone}`,
    `EMAIL;TYPE=INTERNET,WORK:${site.email}`,
    `URL:${site.url}`,
    `ADR;TYPE=WORK:;;;${site.city};${site.region};;USA`,
    'END:VCARD',
  ].join('\r\n');
  return new Response(vcf, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="jentzen-pepple.vcf"',
    },
  });
}
