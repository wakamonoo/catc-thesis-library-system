"use client";
import { createContext, useCallback, useRef, useState } from "react";
import ActionLoader from "@/components/loaders/actionLoader";
import NavLoader from "@/components/loaders/navLoader";

export const LoaderContext = createContext();

export const LoaderProvider = ({ children }) => {
  const [isNavLoading, setIsNavLoading] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [actionLoadingText, setActionLoadingText] = useState(
    "Processing Request...",
  );
  const actionRequestIds = useRef(new Set());

  const startActionLoading = useCallback(
    (requestId, actionLoadingText = "Processing Request...") => {
      if (actionRequestIds.current.has(requestId)) return false;

      setActionLoadingText(actionLoadingText);
      actionRequestIds.current.add(requestId);
      setIsActionLoading(actionRequestIds.current.size > 0);
      return true;
    },
    [],
  );

  const finishActionLoading = useCallback((requestId) => {
    if (!actionRequestIds.current.delete(requestId)) return;

    setIsActionLoading(actionRequestIds.current.size > 0);
  }, []);

  return (
    <LoaderContext.Provider
      value={{
        isNavLoading,
        setIsNavLoading,
        isActionLoading,
        setIsActionLoading,
        actionLoadingText,
        setActionLoadingText,
        startActionLoading,
        finishActionLoading,
      }}
    >
      {children}
      <NavLoader />
      {isActionLoading && <ActionLoader />}
    </LoaderContext.Provider>
  );
};
