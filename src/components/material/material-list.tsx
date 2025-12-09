'use client';

import React, { useMemo } from 'react';
import { useMaterialMutation, useMaterialQuery } from '@/hooks/use-material';
import { useMaterialDialogStore, useMaterialStore } from '@/stores/material-store';
import { materialColums } from './colums';
import { PaginationState, SortingState } from '@tanstack/react-table';
import { DataTable } from '../shared/data-table';
// import { MaterialFormSheet } from './material-form';
// import { ConfirmDialog } from '../shared/confirm-dialog';
// import { MaterialFilters } from './material-filters';
import dynamic from 'next/dynamic';
import { DataTableSkeleton } from '../shared/data-table-skeleton';

// 1. Lazy Load Form & Dialog
// ssr: false vì các component này chỉ bật lên khi tương tác ở client
const MaterialFormSheet = dynamic(() => import('./material-form').then((mod) => mod.MaterialFormSheet), { ssr: false });

const ConfirmDialog = dynamic(() => import('../shared/confirm-dialog').then((mod) => mod.ConfirmDialog), {
  ssr: false,
});

// Filters cũng có thể lazy nếu nó quá nặng (tùy chọn)
const MaterialFilters = dynamic(() => import('./material-filters').then((mod) => mod.MaterialFilters), {
  loading: () => <div className="w-[200px] h-10 bg-gray-100 animate-pulse rounded" />,
});

const MaterialList = () => {
  // 1. Lấy dữ liệu từ React Query
  const { data, isLoading, isError, isFetching } = useMaterialQuery();

  // 2. Lấy state từ Zustand
  const { page, perPage, sort, setPagination, setSort, setSearch } = useMaterialStore();

  const paginationState: PaginationState = useMemo(
    () => ({
      pageIndex: page - 1,
      pageSize: perPage,
    }),
    [page, perPage]
  );

  // Hàm handle change chuẩn cho Tanstack Table
  const handlePaginationChange = (updater: any) => {
    const nextState = typeof updater === 'function' ? updater(paginationState) : updater;

    setPagination(nextState.pageIndex + 1, nextState.pageSize);
  };

  const handleSortingChange = (updater: any) => {
    const nextState = typeof updater === 'function' ? updater(sort) : updater;
    setSort(nextState);
  };

  // 5. Xử lý Search (Đã debounce trong DataTable rồi, chỉ cần gọi setSearch của store)
  const handleSearchChange = (val: string) => {
    setSearch(val);
  };

  const { isOpen, type, data: selectedMaterial, onClose } = useMaterialDialogStore();
  const { deleteMutation } = useMaterialMutation();

  const isDeleteOpen = isOpen && type === 'delete';

  const handleDelete = () => {
    // Sửa lỗi cú pháp .?_id thành ?._id
    if (selectedMaterial?._id) {
      deleteMutation.mutate(selectedMaterial._id, {
        onSuccess: () => onClose(),
      });
    }
  };
  if (isError) return <div className="text-red-500">Đã có lỗi xảy ra khi tải dữ liệu.</div>;
  return (
    <div className="container mx-auto space-y-4">
      {/* Logic hiển thị: 
         1. Lần đầu vào trang (isLoading): Hiện Skeleton.
         2. Đã có data: Hiện DataTable.
         3. Đang filter/paging (isFetching): Table cũ vẫn hiện (nhờ placeholderData), 
            nhưng có thể làm mờ nhẹ để báo hiệu.
      */}

      {isLoading ? (
        <DataTableSkeleton columnCount={materialColums.length} rowCount={10} />
      ) : (
        <div className={`transition-opacity duration-200 ${isFetching ? 'opacity-70 pointer-events-none' : ''}`}>
          <DataTable
            columns={materialColums}
            data={data?.data?.items || []}
            pageCount={data?.data.pagination.totalPage || 0}
            pagination={paginationState}
            sorting={sort}
            onPaginationChange={handlePaginationChange}
            onSortingChange={handleSortingChange}
            onSearchChange={handleSearchChange}
            // Filter được load lazy
            filterSlot={<MaterialFilters />}
          />
        </div>
      )}

      {/* Component ẩn, chỉ load code khi cần thiết */}
      <MaterialFormSheet />

      <ConfirmDialog
        open={isDeleteOpen}
        onOpenChange={onClose}
        onConfirm={handleDelete}
        title="Xác nhận xóa vật tư?"
        description={
          <span>
            Bạn có chắc muốn xóa vật tư <span className="font-bold text-red-500">"{selectedMaterial?.name}"</span>{' '}
            không?
          </span>
        }
        confirmText="Xóa ngay"
        isLoading={deleteMutation.isPending}
        variant="destructive"
      />
    </div>
  );
};

export default MaterialList;
