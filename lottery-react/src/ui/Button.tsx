import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import cx from "classnames";
import s from "./Button.module.scss";

type Variant = "default" | "primary" | "danger" | "ghost";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export default function Button({
  variant = "default",
  className,
  children,
  ...rest
}: PropsWithChildren<Props>) {
  return (
    <button
      className={cx(s.btn, className, {
        [s.primary]: variant === "primary",
        [s.danger]: variant === "danger",
        [s.ghost]: variant === "ghost",
      })}
      {...rest}
    >
      {children}
    </button>
  );
}
