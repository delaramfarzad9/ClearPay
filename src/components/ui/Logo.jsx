import { useId } from "react";
import { Link } from "react-router";

export default function Logo() {
  const id = useId();
  const backGradient = `${id}-back`;
  const frontGradient = `${id}-front`;
  const cutMask = `${id}-cut`;

  return (
    <Link
      to="/"
      aria-label="ClearPay home"
      className="group inline-flex shrink-0 items-center gap-2.5 text-foreground"
    >
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5"
      >
        <defs>
          <linearGradient
            id={backGradient}
            x1="3"
            y1="6"
            x2="27"
            y2="24"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#051E2E" />
            <stop offset="1" stopColor="#5283AB" />
          </linearGradient>

          <linearGradient
            id={frontGradient}
            x1="13"
            y1="17"
            x2="37"
            y2="33"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#5283AB" />
            <stop offset="1" stopColor="#051E2E" />
          </linearGradient>

          {/* Clean gap where the front card overlaps the back card */}

          <mask
            id={cutMask}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="40"
            height="40"
          >
            <rect width="40" height="40" fill="white" />
            <g transform="rotate(-14 25 25)">
              <rect
                x="13"
                y="17"
                width="24"
                height="16"
                rx="4"
                fill="black"
                stroke="black"
                strokeWidth="3.5"
              />
            </g>
          </mask>
        </defs>

        {/* Back card */}

        <g mask={`url(#${cutMask})`}>
          <g transform="rotate(-14 15 15)">
            <rect
              x="3"
              y="7"
              width="24"
              height="16"
              rx="4"
              fill={`url(#${backGradient})`}
            />

            <rect
              x="3"
              y="11"
              width="24"
              height="3"
              fill="white"
              fillOpacity="0.22"
            />
          </g>
        </g>

        {/* Front card */}

        <g transform="rotate(-14 25 25)">
          <rect
            x="13"
            y="17"
            width="24"
            height="16"
            rx="4"
            fill={`url(#${frontGradient})`}
          />

          <rect
            x="13.4"
            y="17.4"
            width="23.2"
            height="15.2"
            rx="3.6"
            stroke="white"
            strokeOpacity="0.25"
            strokeWidth="0.8"
          />

          <rect
            x="16.5"
            y="21"
            width="5"
            height="3.6"
            rx="1"
            fill="white"
            fillOpacity="0.7"
          />

          <rect
            x="16.5"
            y="27.6"
            width="9"
            height="1.8"
            rx="0.9"
            fill="white"
            fillOpacity="0.55"
          />
        </g>
      </svg>

      <span className="text-2xl font-semibold tracking-tighter">
        Clear<span className="text-[#5283AB]">Pay</span>
      </span>
    </Link>
  );
}
