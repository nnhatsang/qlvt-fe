'use client';

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGroupMaterialQuery } from '@/hooks/use-group-material';
import { useLevelQuery } from '@/hooks/use-level';
import { useMaterialStore } from '@/stores/material-store';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { set } from 'zod';

export const MaterialFilters = () => {
  const { groupId, levelId, setGroupId, setLevelId, search, resetFilters } = useMaterialStore();

  // Gọi API lấy list (đã có cache từ React Query nên rất nhanh)
  const { data: groups } = useGroupMaterialQuery();
  const { data: levels } = useLevelQuery();

  return (
    <div className="flex gap-2 items-center">
      {/* Filter Nhóm */}
      <Select value={groupId || 'all'} onValueChange={(val) => setGroupId(val === 'all' ? '' : val)}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Chọn nhóm" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Tất cả nhóm</SelectItem>
          {groups?.data.items.map((g) => (
            <SelectItem key={g._id} value={g._id}>
              {g.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Filter Cấp */}
      <Select value={levelId || 'all'} onValueChange={(val) => setLevelId(val === 'all' ? '' : val)}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Chọn cấp" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Tất cả cấp</SelectItem>
          {levels?.data?.items.map((l) => (
            <SelectItem key={l._id} value={l._id}>
              {l.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Nút Xóa Filter (nếu cần) */}
      {(groupId || levelId || search) && (
        <Button
          variant="default"
          size="default"
          onClick={() => {
            resetFilters();
          }}
          title="Xóa bộ lọc"
        >
          <X className="h-4 w-4" /> Xoá bộ lọc
        </Button>
      )}
    </div>
  );
};
