import { CapabilityPage, capabilityMetadata } from '@/components/CapabilityPage';

export const metadata = capabilityMetadata('seo');

export default function Page() {
  return <CapabilityPage slug="seo" />;
}
