import { atom, selector } from "recoil";
import { localStorageEffect } from "./recoilStorage";

export type ViewMode = "grid" | "list";
export type Theme = "light" | "dark";

export type UiSettings = {
  viewMode: ViewMode;
  theme: Theme;
};

export const defaultUiSettings: UiSettings = {
  viewMode: "grid",
  theme: "light",
};

export const uiSettingsState = atom<UiSettings>({
  key: "uiSettingsState",
  default: defaultUiSettings,
  effects_UNSTABLE: [localStorageEffect<UiSettings>("lab09-ui-settings")],
});

export const productListClassState = selector<string>({
  key: "productListClassState",
  get: ({ get }) => {
    const { viewMode } = get(uiSettingsState);
    return viewMode === "grid" ? "products-grid" : "products-list";
  },
});
