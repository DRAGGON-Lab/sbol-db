type EditorPalette = {
  foregrounds: Record<string, string>;
  colors: Record<string, string>;
};

export type EditorBrand = Record<"light" | "dark", EditorPalette>;

export type BrandPreset = {
  name: string;
  logo?: string;
  editor?: EditorBrand;
};
