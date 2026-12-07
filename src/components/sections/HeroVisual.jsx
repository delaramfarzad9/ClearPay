import cardImage from "../../assets/images/clearpay-midnight-card.webp";

export default function HeroVisual() {
  return (
    <div className="relative flex min-w-0 w-full items-center justify-center py-8">

      {/* Floating metallic card */}

      <img
        src={cardImage}
        alt="ClearPay premium midnight-blue metallic business card"
        width={829}
        height={1100}
        fetchPriority="high"
        className="hero-card-float relative z-10 h-auto w-[75%] max-w-[370px] object-contain sm:w-[65%] lg:w-full"
      />

      {/* Floating shadow */}

      <div
        aria-hidden="true"
        className="hero-card-shadow absolute bottom-2 left-1/2 h-5 w-[55%] -translate-x-1/2 rounded-full bg-black/20 blur-xl"
      />

    </div>
  );
}