import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "dark" | "outline" | "outlineLight";

const getClassName = (variant: Variant) => `${styles.button} ${styles[variant]}`;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  arrow?: boolean;
};

export function Button({
  variant = "dark",
  arrow = false,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={getClassName(variant)} {...rest}>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
};

export function ButtonLink({
  href,
  variant = "dark",
  arrow = false,
  children,
}: ButtonLinkProps) {
  return (
    <a href={href} className={getClassName(variant)}>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </a>
  );
}