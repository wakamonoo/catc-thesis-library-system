"use client";
import About from "@/components/layout/home/about";
import Programs from "@/components/layout/home/programs";
import Featured from "@/components/layout/home/featured";
import Footer from "@/components/layout/home/footer";
import Hero from "@/components/layout/home/hero";
import { LoaderContext } from "@/context/loaderContext";
import { useContext, useEffect } from "react";

export default function Page() {
  const { setIsNavLoading } = useContext(LoaderContext);

  useEffect(() => {
    setIsNavLoading(false);
  }, [setIsNavLoading]);

  return (
    <>
      <Hero />
      <Featured />
      <Programs />
      <About />
      <Footer />
    </>
  );
}
