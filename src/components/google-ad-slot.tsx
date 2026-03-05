"use client";

import { useEffect } from "react";

type AdsByGoogleWindow = Window & {
  adsbygoogle?: unknown[];
};

export function GoogleAdSlot({
  adClient,
  adSlot,
}: {
  adClient: string;
  adSlot: string;
}) {
  useEffect(() => {
    try {
      const adsWindow = window as AdsByGoogleWindow;
      adsWindow.adsbygoogle = adsWindow.adsbygoogle || [];
      adsWindow.adsbygoogle.push({});
    } catch {
      // Ignore ad script race conditions in development.
    }
  }, [adSlot]);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client={adClient}
      data-ad-slot={adSlot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
