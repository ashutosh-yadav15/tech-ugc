import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost-dark";
  size?: "md" | "sm";
  withArrow?: boolean;
  className?: string;
}

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type BtnProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export function PrimaryButton(props: LinkProps | BtnProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    withArrow = false,
    className = "",
    ...rest
  } = props;

  const classes = [
    "btn",
    `btn-${variant}`,
    size === "sm" ? "btn-sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in rest && typeof rest.href === "string") {
    return (
      <a className={classes} {...rest}>
        <span>{children}</span>
        {withArrow && <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      <span>{children}</span>
      {withArrow && <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />}
    </button>
  );
}
