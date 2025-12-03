// @/stores/useMaterialStore.ts

import { createDialogStore } from './dialog-store';
import { IMaterial } from '@/types/material';
import { createAppStore } from './query-params-stores';

interface MaterialExtraState {
  groupId: string | undefined;
  levelId: string | undefined;
  setGroupId: (id: string) => void;
  setLevelId: (id: string) => void;
}
export const useMaterialStore = createAppStore<MaterialExtraState>(
  // --- Tham số 1: Logic mở rộng (Extension Slice) ---
  (set) => ({
    groupId: undefined,
    levelId: undefined,

    setGroupId: (id) => set({ groupId: id, page: 1 }),
    setLevelId: (id) => set({ levelId: id, page: 1 }),

    // Nếu muốn override hàm resetFilters của base thì viết lại ở đây
    resetFilters: () =>
      set({
        page: 1,
        search: '',
        sort: [],
        groupId: undefined,
        levelId: undefined,
      }),
  }),

  // --- Tham số 2: Config (nếu cần) ---
  { defaultPerPage: 10 }
);
// export const useMaterialStore = createQueryParamsStore();
export const useMaterialDialogStore = createDialogStore<IMaterial>();
