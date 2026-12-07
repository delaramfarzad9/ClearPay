import useReveal from "../../hooks/useReveal";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Component = "div",
}) {
  const { ref, isVisible } = useReveal();

  return (
    <Component
      ref={ref}
      className={`reveal ${
        isVisible ? "reveal-visible" : ""
      } ${className}`}
      style={{
        "--reveal-delay": `${delay}ms`,
      }}
    >
      {children}
    </Component>
  );
}