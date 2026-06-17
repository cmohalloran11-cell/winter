/* eslint-disable @next/next/no-img-element */

type GameLogoProps = {
  src: string;
  name: string;
  className?: string;
};

/**
 * Renders an official game logo (SVG in /public/logos). Plain <img> so each
 * logo keeps its own aspect ratio (these range from wide wordmarks to tall
 * symbols). Size via className height + w-auto.
 */
export default function GameLogo({ src, name, className }: GameLogoProps) {
  return (
    <img
      src={src}
      alt={`${name} logo`}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
}
