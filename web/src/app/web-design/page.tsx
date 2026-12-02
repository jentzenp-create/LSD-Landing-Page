import { CapabilityPage, capabilityMetadata } from '@/components/CapabilityPage';

export const metadata = capabilityMetadata('web-design');

export default function Page() {
  return <CapabilityPage slug="web-design" />;
}
