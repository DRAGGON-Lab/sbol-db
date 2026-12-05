import type { EditorBrand } from "../types";

export const editorBrand: EditorBrand = {
  dark: {
    foregrounds: {
      keyword: "b99ae0",
      predefined: "b99ae0",
      identifier: "e8e5f2",
      comment: "a29db5",
    },
    colors: {
      "editor.background": "#15141f",
      "editor.foreground": "#e8e5f2",
      "editorLineNumber.foreground": "#a29db5",
      "editorLineNumber.activeForeground": "#9de0d5",
      "editor.selectionBackground": "#3c2d53",
      "editor.lineHighlightBackground": "#1a1926",
      "editorCursor.foreground": "#e8e5f2",
      "editorIndentGuide.background1": "#343043",
      "editorIndentGuide.activeBackground1": "#777087",
    },
  },
  light: {
    foregrounds: {
      keyword: "6e34a4",
      predefined: "6e34a4",
      identifier: "142c46",
      comment: "565165",
    },
    colors: {
      "editor.foreground": "#142c46",
      "editorLineNumber.foreground": "#565165",
      "editorLineNumber.activeForeground": "#006d68",
      "editor.selectionBackground": "#ebe2f4",
      "editor.lineHighlightBackground": "#faf8f4",
      "editorCursor.foreground": "#142c46",
      "editorIndentGuide.background1": "#f4f1ea",
      "editorIndentGuide.activeBackground1": "#dcd6df",
    },
  },
};
