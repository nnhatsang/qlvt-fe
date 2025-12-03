import { requestListGroupMaterial } from '@/services/group-material.service';
import { useGroupMaterialStore } from '@/stores/group-material-store';
import { useQuery } from '@tanstack/react-query';

export const useGroupMaterialQuery = (enabled: boolean = true) => {
  const { page, perPage } = useGroupMaterialStore();

  return useQuery({
    queryKey: ['groups'],
    queryFn: () => requestListGroupMaterial({ page, perPage }),
    staleTime: 1000 * 60 * 60, // Cache trong 1 giờ (quan trọng để tăng perf)
    refetchOnWindowFocus: false, // Không fetch lại khi switch tab
    enabled,
  });
};
