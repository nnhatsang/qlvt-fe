import { IMaterial } from '@/types/material';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { Checkbox } from '../ui/checkbox';
import { useMaterialDialogStore } from '@/stores/material-store';
import { Button } from '../ui/button';
import { Edit, Trash } from 'lucide-react';

const ActionCell = ({ row }: { row: IMaterial }) => {
  const { onOpen } = useMaterialDialogStore();

  return (
    <div className="flex gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onOpen('update', row)} // Trigger mở form Sửa
      >
        <Edit className="h-4 w-4 text-blue-500" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onOpen('delete', row)} // Trigger mở popup Xóa
      >
        <Trash className="h-4 w-4 text-red-500" />
      </Button>
    </div>
  );
};
export const materialColums: ColumnDef<IMaterial>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(e) => table.toggleAllPageRowsSelected(!!e)}
      />
    ),
    cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={row.getToggleSelectedHandler()} />,
    enableSorting: false,
    enableHiding: false,
    size: 40,
  },

  {
    accessorKey: 'name',
    header: 'Tên vật tư',
    cell: ({ row }) => {
      const name = row.getValue<string>('name');
      return <span className="font-medium">{name}</span>;
    },
  },

  {
    accessorKey: 'location',
    header: 'Vị trí',
    cell: ({ row }) => {
      const location = row.getValue<string>('location');
      return <span>{location}</span>;
    },
  },

  {
    accessorKey: 'unit',
    header: 'Đơn vị tính',
    cell: ({ row }) => {
      const unit = row.getValue<string>('unit');
      return <span className="font-medium">{unit}</span>;
    },
  },

  {
    accessorKey: 'status',
    header: 'Tình trạng',
    cell: ({ row }) => {
      const status = row.getValue<string>('status');
      return <span className="font-medium">{status}</span>;
    },
  },

  {
    accessorKey: 'quantity',
    header: 'Số lượng',
    cell: ({ row }) => {
      const quantity = row.getValue<number>('quantity');
      return <span className="font-medium">{quantity}</span>;
    },
  },

  {
    accessorKey: 'description',
    header: 'Ghi chú',
    cell: ({ row }) => {
      const description = row.getValue<string>('description');
      return <span className="font-medium">{description}</span>;
    },
  },
  {
    id: 'actions',
    header: 'Thao tác',
    cell: ({ row }) => <ActionCell row={row.original} />,
  },
];
