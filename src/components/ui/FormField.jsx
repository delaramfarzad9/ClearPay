
import { AlertCircle, ChevronDown } from "lucide-react";

export default function FormField({
  label,
  name,
  value,
  onChange,
  onBlur,
  type = "text",
  placeholder,
  required = false,
  error,
  options = [],
  maxLength,
  autoComplete,
}) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const counterId = `${id}-counter`;

  const describedBy = [
    error ? errorId : null,
    type === "textarea" && maxLength ? counterId : null,
  ]
    .filter(Boolean)
    .join(" ");

  const sharedProps = {
    id,
    name,
    value,
    onChange,
    onBlur,
    required,
    maxLength,
    autoComplete,
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy || undefined,
    className: `form-control ${
      error ? "form-control-error" : ""
    }`,
  };

  return (
    <div className="min-w-0 space-y-2">

      {/* Input label */}

      <label
        htmlFor={id}
        className="block text-sm font-semibold text-foreground"
      >
        {label}

        {required && (
          <span
            className="ml-1 text-primary"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      {/* Textarea */}

      {type === "textarea" ? (
        <textarea
          {...sharedProps}
          placeholder={placeholder}
          rows={5}
          className={`${sharedProps.className} resize-y`}
        />
      ) : type === "select" ? (

        /* Dropdown */

        <div className="relative">

          <select
            {...sharedProps}
            className={`${sharedProps.className} appearance-none pr-12`}
          >

            <option value="">
              {placeholder || "Select an option"}
            </option>

            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}

          </select>

          <ChevronDown
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
          />

        </div>
      ) : (

        /* Regular text input */

        <input
          {...sharedProps}
          type={type}
          placeholder={placeholder}
        />

      )}

      {/* Character counter */}

      {type === "textarea" && maxLength && (
        <p
          id={counterId}
          className="text-right text-xs tabular-nums text-muted"
        >
          {value.length}/{maxLength} characters
        </p>
      )}

      {/* Validation feedback */}

      {error && (
        <p
          id={errorId}
          className="flex items-start gap-2 text-sm text-error"
        >

          <AlertCircle
            size={16}
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />

          {error}

        </p>
      )}

    </div>
  );
}
