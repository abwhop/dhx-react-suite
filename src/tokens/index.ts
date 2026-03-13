/**
 * Design Tokens — single source of truth for colours, spacing and typography.
 *
 * @example Override for a dark/custom theme:
 * import { tokens } from "dhx-react-suite";
 * tokens.primary = "#7c3aed";
 */
const tokens = {
  primary:   "#0288d1",
  primaryDk: "#01579b",
  primaryLt: "#e1f5fe",
  success:   "#43a047",
  danger:    "#e53935",
  warning:   "#fb8c00",
  bg:        "#f5f7fa",
  surface:   "#ffffff",
  border:    "#dde3ea",
  borderDk:  "#b0bec5",
  text:      "#3d4a5c",
  textSec:   "#6b7a8d",
  textMut:   "#9aa5b1",
  shadow:    "0 2px 8px rgba(0,0,0,.10)",
  shadowLg:  "0 8px 28px rgba(0,0,0,.14)",
  r:         "4px",
  rMd:       "8px",
  font:      "'Segoe UI', system-ui, -apple-system, sans-serif",
};

export type Tokens = typeof tokens;
export default tokens;
