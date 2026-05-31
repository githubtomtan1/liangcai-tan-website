import React from "react";

export function Button({
  className = "",
  variant = "default",
  asChild = false,
  children,
  ...props
}) {
  const baseClass =
    "inline-flex items-center justify-center font-medium transition disabled:pointer-events-none disabled:opacity-50";

  const variantClass =
    variant === "outline"
      ? "border border-slate-300 bg-white text-slate-950 hover:bg-slate-50"
      : "bg-slate-950 text-white hover:bg-slate-800";

  const finalClass = `${baseClass} ${variantClass} ${className}`;

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: `${finalClass} ${children.props.className || ""}`,
      ...props,
    });
  }

  return (
    <button className={finalClass} {...props}>
      {children}
    </button>
  );
}