'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import MasterUIKitView from '@/components/MasterUIKitView';

export default function DesignHubUIKitPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-page-bg text-ink">
      <div className="bg-deep-navy text-white border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-2.5 flex items-center justify-between gap-4 text-xs">
          <Link
            href="/design-hub"
            className="inline-flex items-center gap-1.5 font-semibold text-white/90 hover:text-accent-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to ApkiReturn Design Hub
          </Link>
          <span className="text-white/65 hidden sm:inline">
            Source: components/MasterUIKitView.tsx
          </span>
        </div>
      </div>
      <MasterUIKitView
        onBackToHomepage={() => router.push('/')}
        onOpenConsult={() => router.push('/')}
      />
    </div>
  );
}

