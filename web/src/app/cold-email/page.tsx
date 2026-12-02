import { CapabilityPage, capabilityMetadata } from '@/components/CapabilityPage';

export const metadata = capabilityMetadata('cold-email');

export default function Page() {
  return <CapabilityPage slug="cold-email" />;
}
