"use client";
import { createContext, useCallback, useRef, useState } from "react";
import { PageLoader } from "@/components/loaders/pageLoader";
import ActionLoader from "@/components/loaders/actionLoader";

export const LoaderContext = createContext();

export const LoaderProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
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
        setIsLoading,
        isActionLoading,
        setIsActionLoading,
        actionLoadingText,
        setActionLoadingText,
        startActionLoading,
        finishActionLoading,
      }}
    >
      {children}
      {isLoading && <PageLoader />}
      {isActionLoading && <ActionLoader />}
    </LoaderContext.Provider>
  );
};
