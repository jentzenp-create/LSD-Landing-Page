import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Local Sun Digital (Jentz, LLC) collects, uses and protects information from this website, our forms and our SMS program.',
};

export default function Privacy() {
  return <LegalPage file="privacy.md" title="Privacy policy" />;
}
