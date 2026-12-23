import { useEffect } from "react";

export function useScrollToHash(pathname) {
  useEffect(() => {
    const scrollToTarget = () => {
      const hash = window.location.hash.replace(/^#/, "");

      if (!hash) {
        window.scrollTo(0, 0);
        return;
      }

      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
      }
    };

    const timer = window.setTimeout(scrollToTarget, 60);
    return () => window.clearTimeout(timer);
  }, [pathname]);
}
