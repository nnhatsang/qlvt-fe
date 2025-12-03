// @/hooks/queries/useMaterialQuery.ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { baseApiURL } from '@/utils/baseUrl';
import { IMaterial, IMaterialParams, IMaterialRequest } from '@/types/material';
import { createMaterial, deleteMaterial, requestListMaterial, updateMaterial } from '@/services/material.service';
import { useMaterialStore } from '@/stores/material-store';
import { toast } from 'sonner';
import { createDialogStore } from '@/stores/dialog-store';
import { MaterialFormValues } from '@/schema/material.shcema';
import { cleanParams } from '@/utils/clean-param';

// Hàm fetch data tách biệt

export const useMaterialQuery = () => {
  // Lấy state từ Zustand
  const { page, perPage, search, groupId, levelId } = useMaterialStore();
  const queryParams = cleanParams({
    page,
    perPage,
    search,
    groupId,
    levelId,
  });

  return useQuery({
    queryKey: ['materials', queryParams],
    queryFn: () => requestListMaterial(queryParams as IMaterialParams),
    refetchOnWindowFocus: false,
    retry: false,
    placeholderData: (previousData) => previousData, // Giữ data cũ khi đang loading trang mới (trải nghiệm mượt hơn)
  });
};
export const useMaterialMutation = () => {
  const queryClient = useQueryClient();

  const onSuccess = (message: string) => {
    queryClient.invalidateQueries({ queryKey: ['materials'] });
    toast.success(message);
  };

  const createMutation = useMutation({
    mutationFn: createMaterial,
    onSuccess: () => onSuccess('Thêm vật tư thành công!'),
    onError: (err) => toast.error('Thêm thất bại'),
  });

  // const updateMutation = useMutation({
  //   mutationFn: updateMaterial,
  //   onSuccess: () => onSuccess('Cập nhật vật tư thành công!'),
  //   onError: (err) => toast.error('Cập nhật thất bại'),
  // });
  const updateMutation = useMutation({
    // React Query truyền "values" từ form vào đây
    mutationFn: (values: MaterialFormValues) => {
      const { _id, ...payload } = values;
      if (!_id) throw new Error('ID không tồn tại để cập nhật');
      return updateMaterial(_id, payload);
    },
    onSuccess: () => onSuccess('Cập nhật vật tư thành công!'),
    onError: (err) => toast.error('Cập nhật thất bại'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteMaterial,
    onSuccess: () => onSuccess('Xóa vật tư thành công!'),
    onError: (err) => toast.error('Xóa thất bại'),
  });

  return { createMutation, deleteMutation, updateMutation };
};
