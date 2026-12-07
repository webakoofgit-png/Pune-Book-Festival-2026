import { useEffect, useState } from "react";

import { getShantataPhase, type ShantataPhase } from "@/lib/festival";

export function useShantataPhase() {
  const [phase, setPhase] = useState<ShantataPhase | null>(null);

  useEffect(() => {
    const updatePhase = () => setPhase(getShantataPhase(new Date()));
    updatePhase();
    const interval = window.setInterval(updatePhase, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return phase;
}
