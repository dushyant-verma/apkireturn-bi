import type { Metadata } from 'next';
import DesignHubApp from '@/components/design-hub/DesignHubApp';
// Original homepage preserved in @/components/ApkiReturnApp and mounted at /homepage

export const metadata: Metadata = {
  title: 'ApkiReturn Design Showcase',
  description:
    'Explore ApkiReturn homepage designs, multistep form, and UI Kit.',
};

export default function HomePage() {
  return <DesignHubApp />;
}
