'use client';

import React, { useMemo } from 'react';
import { useMaterialMutation, useMaterialQuery } from '@/hooks/use-material';
import { useMaterialDialogStore, useMaterialStore } from '@/stores/material-store';
import { materialColums } from './colums';
import { PaginationState, SortingState } from '@tanstack/react-table';
import { Button } from '../ui/button';
import { MaterialFormSheet } from './material-form';
import { DataTable } from '../shared/data-table';
import { ConfirmDialog } from '../shared/confirm-dialog';
import { MaterialFilters } from './material-filters';

const MaterialList = () => {
  // 1. Lấy dữ liệu từ React Query
  const { data, isLoading, isError } = useMaterialQuery();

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

  if (isLoading) return <div>Đang tải dữ liệu...</div>;
  if (isError) return <div>Đã có lỗi xảy ra khi tải dữ liệu.</div>;

  return (
    <div className="container mx-auto ">
      <DataTable
        columns={materialColums}
        data={data?.data?.items || []}
        pageCount={data?.data.pagination.totalPage || 0} // Tổng số trang từ API
        pagination={paginationState}
        sorting={sort}
        onPaginationChange={handlePaginationChange}
        onSortingChange={handleSortingChange}
        onSearchChange={handleSearchChange}
        filterSlot={<MaterialFilters />}
      />
      <MaterialFormSheet />
      <ConfirmDialog
        open={isDeleteOpen}
        onOpenChange={onClose}
        onConfirm={handleDelete}
        title="Xác nhận xóa vật tư?"
        description={
          <span>
            Bạn có chắc muốn xóa vật tư
            <span className="font-bold text-red-500">"{selectedMaterial?.name}"</span> không?
            <br />
            Hành động này sẽ xóa vĩnh viễn khỏi hệ thống.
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
