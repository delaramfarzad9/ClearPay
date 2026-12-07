
import { useId } from "react";

export default function RangeInput({
  label,
  value,
  min = 0,
  max,
  step = 1,
  onChange,
  prefix = "",
}) {
  const id = useId();

  const percentage =
    ((value - min) / (max - min)) * 100;

  function formatValue(number) {
    return `${prefix}${number.toLocaleString("en-GB")}`;
  }

  return (
    <div className="space-y-4">

      <div className="flex flex-wrap items-center justify-between gap-3">

        <label
          htmlFor={id}
          className="text-sm font-semibold text-foreground"
        >
          {label}
        </label>

        <output
          htmlFor={id}
          className="text-xl font-semibold tabular-nums text-primary"
        >
          {formatValue(value)}
        </output>

      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={formatValue(value)}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        className="pricing-range w-full"
        style={{
          "--range-progress": `${percentage}%`,
        }}
      />

      <div
        aria-hidden="true"
        className="flex justify-between text-xs text-muted"
      >
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>

    </div>
  );
}
