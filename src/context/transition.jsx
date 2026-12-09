import { createContext, useCallback, useMemo, useRef, useState } from "react";

const TransitionContext = createContext({
  completed: false,
  previousRoute: null,
  currentRoute: null,
  isFromLoading: false,
  toggleCompleted: () => {},
  updateRoute: () => {},
  resetFromLoading: () => {},
});

export const TransitionProvider = ({ children }) => {
  const [completed, setCompleted] = useState(false);
  const [previousRoute, setPreviousRoute] = useState(null);
  const [currentRoute, setCurrentRoute] = useState(null);
  const [isFromLoading, setIsFromLoading] = useState(false);
  const currentRouteRef = useRef(null);

  // Stable callbacks: consumers list these as effect dependencies, so a new
  // function on every render would re-run those effects on every render.
  const toggleCompleted = useCallback((value) => {
    setCompleted(value);
  }, []);

  const updateRoute = useCallback((newRoute) => {
    const current = currentRouteRef.current;
    if (current === newRoute) return;

    currentRouteRef.current = newRoute;
    setPreviousRoute(current);
    setCurrentRoute(newRoute);
    // First navigation straight from the loading screen to home.
    setIsFromLoading(current === null && newRoute === "/");
  }, []);

  const resetFromLoading = useCallback(() => {
    setIsFromLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      toggleCompleted,
      completed,
      previousRoute,
      currentRoute,
      isFromLoading,
      updateRoute,
      resetFromLoading,
    }),
    [
      toggleCompleted,
      completed,
      previousRoute,
      currentRoute,
      isFromLoading,
      updateRoute,
      resetFromLoading,
    ],
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}
    </TransitionContext.Provider>
  );
};

export default TransitionContext;
