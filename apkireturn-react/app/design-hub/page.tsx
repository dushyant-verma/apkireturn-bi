import type { Metadata } from 'next';
import DesignHubApp from '@/components/design-hub/DesignHubApp';

export const metadata: Metadata = {
  title: 'ApkiReturn Design Hub — Central Design & Concept Navigator',
  description:
    'Central workspace for all ApkiReturn homepage concepts, Google Stitch wireframes, UI Kits, design comparisons, and React development resources.',
};

export default function DesignHubPage() {
  return <DesignHubApp />;
}

