"use client";
import { createContext, useContext, useEffect, useState } from "react";

export const ThesisContext = createContext();

export const ThesisProvider = ({ children }) => {
  const [theses, setTheses] = useState([]);
  const [featuredTheses, setFeaturedTheses] = useState([]);
  const [thesesLoad, setThesesLoad] = useState(true);
  const [showAddThesisModal, setShowAddThesisModal] = useState(false);

  const fetchTheses = async () => {
    try {
      const res = await fetch("/api/theses/getTheses", {
        method: "GET",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch theses.");
      }

      setTheses(data.result);
    } catch (err) {
      console.error("failed to fetch theses:", err);
      setTheses([]);
    }
  };

  const fetchFeaturedTheses = async () => {
    try {
      const res = await fetch("/api/theses/getFeaturedTheses", {
        method: "GET",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch featured theses.");
      }

      setFeaturedTheses(data.result);
    } catch (err) {
      console.error("Failed to fetch featured theses:", err);
      setFeaturedTheses([]);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([fetchTheses(), fetchFeaturedTheses()]);
      setThesesLoad(false);
    };

    fetchData();
  }, []);

  return (
    <ThesisContext.Provider
      value={{
        theses,
        setTheses,
        featuredTheses,
        thesesLoad,
        fetchTheses,
        showAddThesisModal,
        setShowAddThesisModal,
      }}
    >
      {children}
    </ThesisContext.Provider>
  );
};
