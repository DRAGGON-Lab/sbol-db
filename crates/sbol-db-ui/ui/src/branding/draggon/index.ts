import { brandNames } from "../names";
import type { BrandPreset } from "../types";
import { editorBrand } from "./editor";
import logo from "./logo.svg?url";
import "./theme.css";

export const brand: BrandPreset = {
  name: brandNames.draggon,
  logo,
  editor: editorBrand,
};
