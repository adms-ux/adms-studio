"use client";

import { useEffect, useState } from "react";

export type QualityTier = "high" | "medium" | "fallback";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: NetworkInformationLike;
}

function evaluateQualityTier(): QualityTier {
  if (typeof window === "undefined") {
    return "high";
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const nav = navigator as NavigatorWithHints;
  const connection = nav.connection;
  const saveData = connection?.saveData === true;
  const slowConnection =
    connection?.effectiveType === "2g" ||
    connection?.effectiveType === "slow-2g";

  // Fallback ONLY for reduced motion, data saver, or 2g/slow-2g connections.
  if (prefersReducedMotion || saveData || slowConnection) {
    return "fallback";
  }

  // Modest hardware stays on medium (dpr=1, full canvas + ScrollTrigger + loops).
  const lowCores =
    typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;
  const lowMemory =
    typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;

  if (lowCores || lowMemory) {
    return "medium";
  }

  return "high";
}

export function useQualityTier(): {
  tier: QualityTier;
  maxDpr: number;
  enableLenis: boolean;
} {
  const [tier, setTier] = useState<QualityTier>("high");

  useEffect(() => {
    const update = () => setTier(evaluateQualityTier());
    update();

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", update);

    const nav = navigator as NavigatorWithHints;
    const connection = nav.connection;
    connection?.addEventListener?.("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      connection?.removeEventListener?.("change", update);
    };
  }, []);

  return {
    tier,
    maxDpr: tier === "medium" ? 1 : 1.5,
    enableLenis: tier === "high",
  };
}
