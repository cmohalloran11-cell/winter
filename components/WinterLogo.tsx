import Image from "next/image";

type WinterLogoProps = {
  className?: string;
};

/**
 * Winter org crest — the official white "W" trident mark.
 * Source asset: public/winter-logo.png (white on transparent, 360×669 content).
 * Size it via `className` height (e.g. "h-6 w-auto"); it's meant to sit on a
 * dark/slate surface so the white mark reads.
 */
export default function WinterLogo({ className }: WinterLogoProps) {
  return (
    <Image
      src="/winter-logo.png"
      alt="Winter"
      width={360}
      height={669}
      className={className}
      priority
    />
  );
}
