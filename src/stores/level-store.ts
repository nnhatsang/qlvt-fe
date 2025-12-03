import { ILevel } from "@/types/level";
import { createDialogStore } from "./dialog-store";
import { createAppStore } from "./query-params-stores";

export const useLevelStore = createAppStore();
export const useLevelDialogStore = createDialogStore<ILevel>();