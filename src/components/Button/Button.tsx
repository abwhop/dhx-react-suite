import { useEffect } from "react";
import { injectStyles } from "../../styles";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize    = "sm" | "md" | "lg";

export interface ButtonProps {
  children?: React.ReactNode;
  variant?:  ButtonVariant;
  size?:     ButtonSize;
  /** Leading icon element */
  icon?:     React.ReactNode;
  disabled?: boolean;
  onClick?:  () => void;
  style?:    React.CSSProperties;
  className?: string;
}

const SIZE_STYLES: Record<ButtonSize, React.CSSProperties> = {
  sm: { height: 24, padding: "0 8px",  fontSize: 12 },
  md: {},
  lg: { height: 38, padding: "0 18px", fontSize: 14 },
};

export function Button({
  children, variant = "primary", size = "md",
  icon, disabled, onClick, style, className = "",
}: ButtonProps) {
  useEffect(injectStyles, []);
  return (
    <button
      className={`dhx dhx-btn dhx-btn-${variant} ${className}`}
      style={{ ...SIZE_STYLES[size], ...style }}
      disabled={disabled}
      onClick={onClick}
    >
      {icon && <span style={{ fontSize: 16 }}>{icon}</span>}
      {children}
    </button>
  );
}
