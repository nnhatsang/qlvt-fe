import { IGroupMaterial } from "@/types/group-material";
import { createDialogStore } from "./dialog-store";
import { createAppStore } from "./query-params-stores";

export const useGroupMaterialStore = createAppStore();
export const useGroupMaterialDialogStore = createDialogStore<IGroupMaterial>();