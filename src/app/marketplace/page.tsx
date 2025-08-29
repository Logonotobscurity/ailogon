
import { MarketplacePage } from '@/components/logon/marketplace-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Discover a rich ecosystem of pre-built AI agents, tools, and templates to accelerate your automation journey.",
  openGraph: {
      title: "Logon AI Marketplace",
      description: "Discover pre-built AI agents and tools.",
  },
  twitter: {
      title: "Logon AI Marketplace",
      description: "Discover pre-built AI agents and tools.",
  },
};


export default function Marketplace() {
  return <MarketplacePage />;
}
