
/*
  ClearPay signature engraved ribbon.

  Inspired by guilloché patterns traditionally
  used in banknotes and financial documents.
*/

const ribbonLines = Array.from({ length: 46 }, (_, i) => {
  const points = [];

  for (let x = 0; x <= 800; x += 8) {
    const y =
      300 +
      (i - 23) * 6 +
      110 * Math.sin(x * 0.0095 + i * 0.14);

    points.push(`${x} ${y.toFixed(1)}`);
  }

  return `M${points.join(" L")}`;
});

export default function EngravedRibbon({
  className = "",
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={`pointer-events-none select-none [mask-image:radial-gradient(closest-side,#000_45%,transparent_100%)] ${className}`}
    >

      {ribbonLines.map((d, index) => (
        <path
          key={index}
          d={d}
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity={index % 2 === 0 ? 0.55 : 0.3}
          vectorEffect="non-scaling-stroke"
        />
      ))}

    </svg>
  );
}
