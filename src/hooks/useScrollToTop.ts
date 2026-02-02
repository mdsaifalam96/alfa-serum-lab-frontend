import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Hook that scrolls the window to the top whenever the route changes.
 * Use this in the main Layout component to ensure all page navigations start at the top.
 */
export function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
}
