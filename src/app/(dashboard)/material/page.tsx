import { ContentLayout } from '@/components/admin-panel/content-layout';
import PlaceholderContent from '@/components/demo/placeholder-content';
import { MaterialFormSheet } from '@/components/material/material-form';
import MaterialList from '@/components/material/material-list';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

import Link from 'next/link';
import React from 'react';

const PageMaterial = async () => {
  // const materialRes = await fetch(`${baseApiURL}/material?page=1&perPage=10`, {
  //   method: 'GET',
  //   headers: { 'Content-Type': 'application/json' },
  // }).then((res) => res.json());

  // console.log(materialRes);
  return (
    <ContentLayout title="Vật tư">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Material</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <PlaceholderContent>
        <MaterialList
        // data={materialRes.data.items}
        // curPage={materialRes.data.pagination.page}
        // perPage={materialRes.data.pagination.perPage}
        // pageCount={materialRes.data.pagination.totalPage}
        // totalCount={materialRes.data.pagination.total}
        />
      </PlaceholderContent>
    </ContentLayout>
  );
};

export default PageMaterial;
