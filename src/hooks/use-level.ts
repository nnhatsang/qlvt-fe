import { requestListGroupMaterial } from '@/services/group-material.service';
import { requestListLevel } from '@/services/level.service';
import { useGroupMaterialStore } from '@/stores/group-material-store';
import { useLevelStore } from '@/stores/level-store';
import { useQuery } from '@tanstack/react-query';

export const useLevelQuery = (enabled: boolean = true) => {
  const { page, perPage } = useLevelStore();

  return useQuery({
    queryKey: ['level'],
    queryFn: () => requestListLevel({ page, perPage }),
    staleTime: 1000 * 60 * 60, // Cache trong 1 giờ (quan trọng để tăng perf)
    refetchOnWindowFocus: false, // Không fetch lại khi switch tab
    enabled
  });
};
