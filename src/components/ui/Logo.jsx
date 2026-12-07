
import { Link } from "react-router";

export default function Logo() {
  return (
    <Link
      to="/"
      aria-label="ClearPay home"
      className="inline-flex shrink-0 items-center gap-2 text-foreground"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >

        <path
          d="M5 22 L11 9 Q13 5 18 5 H34 Q38 5 36 10 L31 21 H5Z"
          fill="var(--cp-brand)"
        />

        <path
          d="M9 19 H34 L28 32 Q26 36 21 36 H5 Q1 36 3 31Z"
          fill="var(--cp-accent)"
        />

        <path
          d="M9 19 H31 L28 25 H6Z"
          fill="var(--cp-primary)"
        />

      </svg>

      <span className="text-2xl font-bold tracking-tight">
        ClearPay
      </span>

    </Link>
  );
}
