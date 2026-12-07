
import { Link } from "react-router";

const variants = {
  primary:
    "bg-primary text-on-primary border-transparent hover:bg-primary-hover",

  secondary:
    "bg-surface text-foreground border-line hover:bg-primary-soft hover:border-primary",

  soft:
    "bg-primary-soft text-primary border-transparent hover:bg-surface-muted",

  ghost:
    "bg-transparent text-foreground border-transparent hover:bg-surface-muted",
};

const sizes = {
  sm: "min-h-11 px-6 py-2 text-sm",
  md: "min-h-12 px-7 py-3 text-sm",
  lg: "min-h-14 px-8 py-3.5 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  type = "button",
  className = "",
  ...props
}) {
  const classes = `
    interactive-button
    inline-flex items-center justify-center gap-4
    rounded-pill border font-semibold
    disabled:cursor-not-allowed disabled:opacity-50
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `;

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        {...props}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}
