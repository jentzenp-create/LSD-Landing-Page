import { CapabilityPage, capabilityMetadata } from '@/components/CapabilityPage';

export const metadata = capabilityMetadata('ai-agents');

export default function Page() {
  return <CapabilityPage slug="ai-agents" />;
}
