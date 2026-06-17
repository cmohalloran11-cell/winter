"use client";

import { useEffect, useState } from "react";

/**
 * Twitch player embed. Twitch requires a `parent` param matching the host
 * serving the page, so we read it on the client (works on localhost and in
 * production without config).
 */
export default function StreamEmbed({ channel }: { channel: string }) {
  const [parent, setParent] = useState<string | null>(null);

  useEffect(() => {
    setParent(window.location.hostname);
  }, []);

  if (!parent) {
    return <div className="aspect-video w-full animate-pulse rounded-xl bg-white/5" />;
  }

  return (
    <iframe
      src={`https://player.twitch.tv/?channel=${encodeURIComponent(channel)}&parent=${encodeURIComponent(parent)}&muted=true`}
      title={`${channel} on Twitch`}
      allow="autoplay; fullscreen"
      allowFullScreen
      className="aspect-video w-full rounded-xl border border-white/10"
    />
  );
}
