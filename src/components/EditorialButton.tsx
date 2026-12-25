import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

interface EditorialButtonBaseProps {
  children: ReactNode;
  size?: "default" | "sm";
  fullWidth?: boolean;
  active?: boolean;
  className?: string;
}

interface EditorialButtonLinkProps extends EditorialButtonBaseProps {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
  loading?: never;
}

interface EditorialButtonActionProps extends EditorialButtonBaseProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

type EditorialButtonProps =
  | EditorialButtonLinkProps
  | EditorialButtonActionProps;

export function EditorialButton({
  children,
  size = "default",
  fullWidth = false,
  active = false,
  className = "",
  ...rest
}: EditorialButtonProps) {
  const isCompact = size === "sm";

  const rootClasses = [
    "group inline-flex items-stretch overflow-hidden rounded-[2px] border backdrop-blur-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A438]",
    active
      ? "border-[#D4A438] bg-[#071426]/90 text-[#F8F9FA]"
      : "border-[#F8F9FA]/30 bg-[#071426]/80 text-[#F8F9FA] hover:border-[#D4A438]/80 hover:bg-[#071426]/95",
    fullWidth ? "w-full justify-between" : "",
    "disabled:cursor-not-allowed disabled:opacity-60",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const labelClasses = isCompact
    ? "flex items-center px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F9FA] transition-colors duration-200 group-hover:text-[#F8F9FA]"
    : "flex flex-1 items-center justify-center px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F9FA] sm:px-6 sm:py-3.5";

  const arrowBoxClasses = [
    "flex shrink-0 items-center justify-center border-l transition-colors duration-200",
    active
      ? "border-[#D4A438]/60 bg-[#D4A438]/12 text-[#D4A438]"
      : "border-[#F8F9FA]/25 text-[#F8F9FA] group-hover:border-[#D4A438]/60 group-hover:bg-[#D4A438]/10 group-hover:text-[#D4A438]",
    isCompact ? "w-9" : "w-11 sm:w-12",
  ].join(" ");

  const content = (loading?: boolean) => (
    <>
      <span className={labelClasses}>{children}</span>
      <span className={arrowBoxClasses} aria-hidden="true">
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.75} />
        ) : (
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        )}
      </span>
    </>
  );

  if (typeof rest.href === "string") {
    const isHashLink = rest.href.startsWith("#");
    if (isHashLink) {
      return (
        <a href={rest.href} onClick={rest.onClick} className={rootClasses}>
          {content(false)}
        </a>
      );
    }

    return (
      <Link href={rest.href} onClick={rest.onClick} className={rootClasses}>
        {content(false)}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      disabled={rest.disabled || rest.loading}
      onClick={rest.onClick}
      className={rootClasses}
    >
      {content(rest.loading)}
    </button>
  );
}
