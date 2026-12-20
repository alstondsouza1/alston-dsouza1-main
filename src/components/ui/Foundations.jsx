export function Container({ children, className = "" }) {
  return <div className={`ds-container ${className}`}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="space-y-4">
      {eyebrow && <p className="ds-eyebrow">{eyebrow}</p>}
      <h2 className="ds-heading">{title}</h2>
      {description && <p className="ds-copy">{description}</p>}
    </div>
  );
}

export function Button({ href, variant = "primary", children, ...props }) {
  const Component = href ? "a" : "button";
  return (
    <Component
      href={href}
      className={`ds-button ${variant === "secondary" ? "ds-button-secondary" : ""}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function Tag({ children }) {
  return (
    <span className="ds-tag rounded-full px-3 py-1 text-sm">{children}</span>
  );
}

export function Metric({ value, label }) {
  return (
    <div className="space-y-2">
      <p className="ds-metric-value">{value}</p>
      <p className="ds-secondary max-w-60 text-sm leading-relaxed">{label}</p>
    </div>
  );
}
