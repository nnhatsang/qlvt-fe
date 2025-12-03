// @/stores/query-params-stores.ts
import { create, StateCreator } from 'zustand';
import { SortingState } from '@tanstack/react-table';

// 1. Interface Cơ bản (Giữ nguyên)
export interface QueryParamsState {
  page: number;
  perPage: number;
  search: string;
  sort: SortingState;
  setPagination: (page: number, perPage: number) => void;
  setSearch: (keyword: string) => void;
  setSort: (sort: SortingState) => void;
  resetFilters: () => void;
}

interface StoreConfig {
  defaultPage?: number;
  defaultPerPage?: number;
}

// 2. Logic lõi (Base Slice)
// Lưu ý: Dùng 'any' ở tham số set để tránh xung đột type khi merge,
// vì slice này sẽ được dùng trong store lớn hơn.
const createBaseSlice =
  (config?: StoreConfig): StateCreator<QueryParamsState, [], [], QueryParamsState> =>
  (set) => ({
    page: config?.defaultPage ?? 1,
    perPage: config?.defaultPerPage ?? 10,
    search: '',
    sort: [],

    setPagination: (page, perPage) => set({ page, perPage }),
    setSearch: (search) => set({ search, page: 1 }),
    setSort: (sort) => set({ sort }),
    resetFilters: () =>
      set({
        page: config?.defaultPage ?? 1,
        perPage: config?.defaultPerPage ?? 10,
        search: '',
        sort: [],
      }),
  });

// 3. Hàm tạo Store thông minh (SỬA ĐOẠN NÀY)
export const createAppStore = <T = {}>(
  // QUAN TRỌNG:
  // StateCreator<Toàn_Bộ_State, [], [], Phần_State_Mở_Rộng>
  // Điều này cho phép 'set' nhìn thấy cả QueryParamsState lẫn T
  extensionSlice?: StateCreator<QueryParamsState & T, [], [], T>,
  config?: StoreConfig
) => {
  return create<QueryParamsState & T>()((...a: Parameters<StateCreator<QueryParamsState & T, [], [], QueryParamsState & T>>) => ({
    // Gọi Base Slice (ép kiểu ...a để TS không báo lỗi mismatch nhỏ)
    ...createBaseSlice(config)(...(a as Parameters<StateCreator<QueryParamsState, [], [], QueryParamsState>>)),

    // Gọi Extension Slice (nếu có)
    ...(extensionSlice ? extensionSlice(...a) : ({} as T)),
  }));
};
