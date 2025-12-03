// @/stores/factory/create-dialog-store.ts
import { create } from 'zustand';

export type DialogType = 'create' | 'update' | 'delete' | null;

interface BaseDialogState<T> {
  isOpen: boolean;
  type: DialogType;
  data: T | null; // State lưu trữ chấp nhận null

  // Input chấp nhận T hoặc undefined (optional)
  onOpen: (type: DialogType, data?: T) => void;
  onClose: () => void;
}

export const createDialogStore = <T>() => {
  return create<BaseDialogState<T>>((set) => ({
    isOpen: false,
    type: null,
    data: null,

    // SỬA Ở ĐÂY:
    // 1. Xóa " = null" ở tham số data.
    // 2. Dùng "data ?? null" để nếu data là undefined thì gán thành null.
    onOpen: (type, data) => set({ isOpen: true, type, data: data ?? null }),

    onClose: () => set({ isOpen: false, type: null, data: null }),
  }));
};
