"use client";
import { useContext } from "react";
import { LoaderContext } from "@/context/loaderContext";
import SpinLoader from "./spinLoader";

export default function ActionLoader() {
  const { isActionLoading, actionLoadingText } = useContext(LoaderContext);

  return (
    <div
      className={`fixed bottom-4 left-4 bg-accent px-4 py-2 w-full max-w-xs items-center justify-center gap-2 border border-border text-normal rounded-lg shadow-lg ${isActionLoading ? "flex" : "hidden"}`}
    >
      <SpinLoader />
      <p className="text-base font-semibold text-panel leading-4.5">
        {actionLoadingText}
      </p>
    </div>
  );
}
