"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

export function AnalyticsTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname === "/") trackEvent("homepage_visit", { path: pathname });
    else if (pathname === "/research") trackEvent("testing_page_visit", { path: pathname });
    else if (pathname === "/compare") trackEvent("comparison_tool_usage", { path: pathname, metadata: { action: "viewed" } });
    else if (pathname.startsWith("/fragrances/")) trackEvent("fragrance_detail_view", { path: pathname, fragranceSlug: pathname.split("/").pop() });
  }, [pathname]);
  return null;
}
