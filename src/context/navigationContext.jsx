"use client";
import { createContext, useContext, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LoaderContext } from "./loaderContext";

export const NavigationContext = createContext();

export const NavigationProvider = ({ children }) => {
  const [active, setActive] = useState("hero");
  const { setIsNavLoading } = useContext(LoaderContext);
  const router = useRouter();
  const pathname = usePathname();
  const [activeAdminPage, setActiveAdminPage] = useState("dashboard");

  const handleHomeClick = async () => {
    if (pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      router.push("/");
      setActive("hero");
    } else {
      router.push("/");
      setActive("hero");
    }
  };

  const handleFeaturedClick = () => {
    if (pathname === "/") {
      document
        .getElementById("featured")
        ?.scrollIntoView({ behavior: "smooth", block: "start" }); 
    } else {
      setIsNavLoading(true);
      router.push("/#featured");
    }

    setActive("featured");
  };

  const handleProgramsClick = () => {
    if (pathname === "/") {
      document
        .getElementById("programs")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setIsNavLoading(true);
      router.push("/#programs");
    }

    setActive("programs");
  };

  const handleAboutClick = () => {
    if (pathname === "/") {
      document
        .getElementById("about")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setIsNavLoading(true);
      router.push("/#about");
    }

    setActive("about");
  };

  const handleAdminNavigation = (page) => {
    setActiveAdminPage(page);
  };

  return (
    <NavigationContext.Provider
      value={{
        active,
        handleHomeClick,
        handleFeaturedClick,
        handleProgramsClick,
        handleAboutClick,
        activeAdminPage,
        handleAdminNavigation,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};
