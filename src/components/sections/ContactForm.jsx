
import { useRef, useState } from "react";

import {
  ArrowUpRight,
  Check,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

import Button from "../ui/Button";
import FormField from "../ui/FormField";

import {
  initialContactValues,
  enquiryTopics,
} from "../../data/contact";

import {
  validateContact,
  validateContactField,
} from "../../utils/validateContact";

export default function ContactForm() {
  const [values, setValues] = useState({
    ...initialContactValues,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitAttempted, setSubmitAttempted] =
    useState(false);

  const formRef = useRef(null);
  const successRef = useRef(null);

  /* =========================
     UPDATE FORM VALUES
  ========================= */

  function handleChange(event) {
    const { name, type, value, checked } = event.target;

    const nextValue =
      type === "checkbox" ? checked : value;

    setValues((previous) => ({
      ...previous,
      [name]: nextValue,
    }));

    // Revalidate fields that have already been visited.

    if (touched[name] || errors[name]) {
      const error = validateContactField(
        name,
        nextValue
      );

      setErrors((previous) => ({
        ...previous,
        [name]: error,
      }));
    }
  }

  /* =========================
     VALIDATE ON BLUR
  ========================= */

  function handleBlur(event) {
    const { name, type, value, checked } = event.target;

    const fieldValue =
      type === "checkbox" ? checked : value;

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));

    const error = validateContactField(
      name,
      fieldValue
    );

    setErrors((previous) => ({
      ...previous,
      [name]: error,
    }));
  }

  /* =========================
     SUBMIT FORM
  ========================= */

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitAttempted(true);

    const validationErrors = validateContact(values);

    setErrors(validationErrors);

    setTouched(
      Object.fromEntries(
        Object.keys(values).map((name) => [
          name,
          true,
        ])
      )
    );

    const firstError = Object.keys(validationErrors)[0];

    if (firstError) {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector(`[name="${firstError}"]`)
          ?.focus();
      });

      return;
    }

    // Demo only: no information is sent to a server.

    setIsSubmitted(true);

    requestAnimationFrame(() => {
      successRef.current?.focus();
    });
  }

  /* =========================
     RESET FORM
  ========================= */

  function resetForm() {
    setValues({ ...initialContactValues });
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
    setIsSubmitted(false);

    requestAnimationFrame(() => {
      formRef.current
        ?.querySelector('[name="fullName"]')
        ?.focus();
    });
  }

  const hasErrors = Object.values(errors).some(Boolean);

  /* =========================
     SUCCESS STATE
  ========================= */

  if (isSubmitted) {
    return (
      <div className="contact-success flex min-h-[420px] min-w-0 flex-col items-center justify-center rounded-panel border border-line bg-surface p-6 text-center shadow-card sm:min-h-[540px] sm:p-12">

        {/* Success icon */}

        <div
          aria-hidden="true"
          className="mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-success-soft text-success"
        >

          <Check
            size={40}
            strokeWidth={1.5}
          />

        </div>

        {/* Success message */}

        <div>

          <h2
            ref={successRef}
            tabIndex={-1}
            className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >

            Thank you,{" "}

            <span className="hero-heading-gradient">
              {values.fullName.trim().split(/\s+/)[0]}.
            </span>

          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">

            Your enquiry has been validated successfully.

          </p>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">

            No personal information has been
            transmitted or stored externally.

          </p>

        </div>

        {/* Reset button */}

        <Button
          onClick={resetForm}
          variant="secondary"
          className="mt-8"
        >

          Submit another enquiry

          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="interactive-arrow shrink-0"
          />

        </Button>

      </div>
    );
  }

  /* =========================
     CONTACT FORM
  ========================= */

  return (
    <div className="min-w-0 rounded-panel border border-line bg-surface p-5 shadow-card sm:p-9 lg:p-10">

      {/* Form heading */}

      <h2
        id="contact-form-heading"
        className="text-2xl font-semibold tracking-[-0.04em] text-foreground"
      >

        Tell us about{" "}

        <span className="hero-heading-gradient">
          yourself.
        </span>

      </h2>

      <p className="mt-3 text-sm text-muted">

        Fields marked with * are required.

      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        aria-labelledby="contact-form-heading"
        noValidate
        className="mt-8 space-y-6"
      >

        {/* Validation summary */}

        {submitAttempted && hasErrors && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl bg-error-soft p-4 text-sm text-error"
          >

            <AlertCircle
              size={20}
              className="shrink-0"
              aria-hidden="true"
            />

            <p>
              Please review the highlighted fields below.
            </p>

          </div>
        )}

        {/* Full name */}

        <FormField
          label="Full name"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your full name"
          autoComplete="name"
          maxLength={100}
          required
          error={errors.fullName}
        />

        {/* Email address */}

        <FormField
          label="Email address"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@company.com"
          autoComplete="email"
          maxLength={254}
          required
          error={errors.email}
        />

        {/* Business name */}

        <FormField
          label="Business name (optional)"
          name="company"
          value={values.company}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your company"
          autoComplete="organization"
          maxLength={100}
          error={errors.company}
        />

        {/* Enquiry topic */}

        <FormField
          label="How can we help?"
          name="subject"
          type="select"
          value={values.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Select an enquiry topic"
          options={enquiryTopics}
          required
          error={errors.subject}
        />

        {/* Message */}

        <FormField
          label="Your message"
          name="message"
          type="textarea"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Tell us a little about your business and what you're looking for..."
          maxLength={500}
          required
          error={errors.message}
        />

        {/* Consent */}

        <div className="space-y-2">

          <label
            htmlFor="contact-consent"
            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors duration-300 motion-reduce:transition-none sm:gap-4 ${
              errors.consent
                ? "border-error bg-error-soft"
                : values.consent
                  ? "border-primary bg-primary-soft"
                  : "border-line hover:bg-surface-muted"
            }`}
          >

            <input
              id="contact-consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={
                errors.consent
                  ? "contact-consent-error"
                  : undefined
              }
              className="contact-checkbox mt-0.5 shrink-0"
            />

            <span className="text-sm leading-relaxed text-foreground">

              I agree to be contacted regarding my enquiry.

            </span>

          </label>

          {/* Consent error */}

          {errors.consent && (
            <p
              id="contact-consent-error"
              className="flex items-start gap-2 text-sm text-error"
            >

              <AlertCircle
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />

              {errors.consent}

            </p>
          )}

        </div>

        {/* Submit button */}

        <Button
          type="submit"
          size="lg"
          className="w-full"
        >

          Send enquiry

          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="interactive-arrow shrink-0"
          />

        </Button>

        {/* Privacy notice */}

        <div className="flex items-start gap-3">

          <ShieldCheck
            size={18}
            className="mt-0.5 shrink-0 text-success"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed text-muted">

            This is a demonstration form.
            Your information is not transmitted externally.
            Please do not enter sensitive financial details.

          </p>

        </div>

      </form>

    </div>
  );
}
