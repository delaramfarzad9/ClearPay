
import cardImage from "../../assets/images/clearpay-midnight-card.webp";

import EngravedRibbon from "../ui/EngravedRibbon";

export default function HeroVisual() {
  return (
    <div className="relative flex w-full min-w-0 items-center justify-center py-8">

      {/* Signature engraved ribbon */}

      <EngravedRibbon
        className="absolute inset-x-0 inset-y-0 h-full w-full text-primary opacity-40 lg:-inset-x-[12%] lg:w-[124%]"
      />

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
