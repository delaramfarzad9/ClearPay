
export default function FeatureCard({ feature }) {
  const Icon = feature.icon;

  const isSecurity = feature.category === "Security";

  return (
    <article className="interactive-card group flex h-full flex-col rounded-panel border border-line bg-surface p-6 sm:p-8">

      {/* Feature icon */}

      <div
        className={`interactive-icon-filled flex h-14 w-14 items-center justify-center rounded-lg ${
          isSecurity
            ? "bg-accent-soft text-accent"
            : "bg-primary-soft text-primary"
        }`}
      >

        <Icon
          size={27}
          strokeWidth={1.5}
          aria-hidden="true"
        />

      </div>

      {/* Feature category */}

      <p className="mt-7 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
        {feature.category}
      </p>

      {/* Feature title */}

      <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
        {feature.title}
      </h3>

      {/* Feature description */}

      <p className="mt-3 leading-relaxed text-muted">
        {feature.description}
      </p>

    </article>
  );
}
