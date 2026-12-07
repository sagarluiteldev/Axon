import { PrimaryPillButton } from "@/components/ui/BrandPrimitives";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 pt-28 pb-20">
      <div className="text-[120px] sm:text-[220px] leading-[0.88] tracking-[-0.06em] text-coal font-normal">
        404
      </div>
      <p className="mt-6 text-[18px] text-graphite max-w-[38ch]">
        The page you requested could not be found. Return to the main studio experience below.
      </p>
      <div className="mt-8">
        <PrimaryPillButton href="/" label="Back to Home" variant="marigold" />
      </div>
    </div>
  );
}
