import React from 'react';
import { VideoPageHeader } from '@/components/video/VideoPageHeader';

export default function VideosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#12101F]">
      <VideoPageHeader />
      <main className="bg-[#12101F]">{children}</main>
    </div>
  );
}