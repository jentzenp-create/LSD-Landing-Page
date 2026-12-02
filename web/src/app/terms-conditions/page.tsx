import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'SMS terms and conditions',
  description: 'Terms for Local Sun Digital appointment reminder and confirmation text messages, including how to opt out with STOP and get help with HELP.',
};

export default function Terms() {
  return <LegalPage file="terms-conditions.md" title="SMS terms and conditions" />;
}
