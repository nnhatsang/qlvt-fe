'use client';

import * as React from 'react';
import {
  ColumnDef,
  SortingState,
  PaginationState,
  flexRender,
  getCoreRowModel,
  useReactTable,
  Updater,
} from '@tanstack/react-table';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useMaterialDialogStore } from '@/stores/material-store';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];

  // Props cho Server-side
  pageCount: number;
  pagination: PaginationState;
  sorting: SortingState;
  onPaginationChange: (updater: Updater<PaginationState>) => void;
  onSortingChange: (updater: Updater<SortingState>) => void;
  onSearchChange: (value: string) => void; // Hàm này nhận value đã debounce

  filterSlot?: React.ReactNode;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  pageCount,
  pagination,
  sorting,
  onPaginationChange,
  onSortingChange,
  onSearchChange,
  filterSlot,
}: DataTableProps<TData, TValue>) {
  // State local cho Input để xử lý UI mượt mà trước khi debounce
  const [searchTerm, setSearchTerm] = React.useState('');
  const { onOpen } = useMaterialDialogStore(); // data ở đây tự hiểu là IMaterial

  // Debounce search input
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      onSearchChange(searchTerm);
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchTerm, onSearchChange]);

  const table = useReactTable({
    data,
    columns,
    pageCount, // Quan trọng: báo cho table biết tổng số trang từ API
    state: {
      pagination,
      sorting,
    },
    manualPagination: true, // Tắt phân trang client
    manualSorting: true, // Tắt sort client
    manualFiltering: true, // Tắt filter client
    onPaginationChange,
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-4">
      {/* 1. Header: Search + Filter + Button */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            placeholder="Tìm kiếm..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full sm:max-w-[250px]" // Mobile full width
          />
          {filterSlot}
        </div>

        <Button onClick={() => onOpen('create')} className="w-full sm:w-auto">
          Thêm mới
        </Button>
      </div>

      {/* 2. Table */}
      <div className="rounded-md border overflow-x-auto">
        {' '}
        {/* Thêm overflow-x-auto để table không vỡ layout khi nhiều cột */}
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="whitespace-nowrap">
                      {' '}
                      {/* Giữ tiêu đề trên 1 dòng */}
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="whitespace-nowrap">
                      {' '}
                      {/* Giữ nội dung không bị xuống dòng xấu */}
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  Không có dữ liệu.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* 3. Phân trang Responsive */}
      <div className="flex flex-col items-center justify-between gap-4 py-4 sm:flex-row">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <p className="whitespace-nowrap font-medium">Số dòng/trang</p>
          <Select
            value={`${pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Phần nút điều hướng */}
        <div className="flex items-center space-x-2">
          <div className="flex w-[100px] items-center justify-center text-sm font-medium">
            Trang {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Trước
            </Button>
            <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              Sau
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
