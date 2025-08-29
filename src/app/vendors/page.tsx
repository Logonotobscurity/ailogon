
import { VendorsPage } from '@/components/logon/vendors-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Vendors & Partners",
  description: "Leverage our network of technology partners and service providers to build comprehensive AI solutions.",
  openGraph: {
      title: "Logon AI Vendors & Partners",
      description: "Leverage our network to build comprehensive AI solutions.",
  },
  twitter: {
      title: "Logon AI Vendors & Partners",
      description: "Leverage our network to build comprehensive AI solutions.",
  },
};

export default function Vendors() {
  return <VendorsPage />;
}
