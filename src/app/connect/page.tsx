
import { ConnectPage } from '@/components/logon/connect-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Connect With Us",
  description: "Get involved with the Logon AI community. Find documentation, join forums, and contact support.",
  openGraph: {
      title: "Connect With Logon AI",
      description: "Get involved with the Logon AI community.",
  },
  twitter: {
      title: "Connect With Logon AI",
      description: "Get involved with the Logon AI community.",
  },
};

export default function Connect() {
  return <ConnectPage />;
}
