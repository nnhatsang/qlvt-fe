'use client';

import { ContentLayout } from '@/components/admin-panel/content-layout';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

const page = () => {
  const router = useRouter();

  useEffect(() => {
    router.push('/material');
  }, [router]);
  return (
    <>
      <ContentLayout title="Admin Panel">
        <></>
      </ContentLayout>
    </>
  );
};

export default page;
