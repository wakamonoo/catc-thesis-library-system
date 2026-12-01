"use client";

import { BiChevronRight } from "react-icons/bi";
import { FaBolt } from "react-icons/fa";
import { GiBookshelf } from "react-icons/gi";
import { GoVerified } from "react-icons/go";
import sample from "@/assets/hero-img.webp";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { LoaderContext } from "@/context/loaderContext";

const features = [
  {
    id: "01",
    icon: GiBookshelf,
    title: "Extensive Collection",
    description:
      "Explore academic research and thesis works from different programs at CAT-C.",
  },
  {
    id: "02",
    icon: FaBolt,
    title: "Simple Discovery",
    description:
      "Find relevant academic works through an accessible and straightforward search experience.",
  },
  {
    id: "03",
    icon: GoVerified,
    title: "Academic Resources",
    description:
      "Access a centralized collection of student research and academic references.",
  },
];

export default function About() {
  const { setIsNavLoading } = useContext(LoaderContext);

  return (
    <section
      id="about"
      className="px-4 py-16 sm:px-8 md:px-16 lg:px-32 xl:px-64"
    >
      <div className="flex flex-col">
        <p className="font-alt tracking-widest text-base uppercase font-semibold text-yellow">
          What We Offer
        </p>
        <p className="text-normal text-base leading-tight">
          A comprehensive library system built for your academic needs.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.id}
              className="group flex flex-col rounded-xl border border-border bg-panel p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-second text-accent transition-colors duration-200 group-hover:bg-yellow">
                  <Icon className="text-2xl shrink-0" />
                </div>

                <span className="font-alt text-sm font-semibold tracking-widest text-muted/70">
                  {feature.id}
                </span>
              </div>

              <div className="mt-8">
                <h3 className="font-alt text-base font-bold text-accent">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 h-0.5 w-8 rounded-full bg-yellow transition-all duration-200 group-hover:w-14" />
            </article>
          );
        })}
      </div>

      <div className="mt-16 overflow-hidden rounded-2xl border border-border bg-panel shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative min-h-70 md:min-h-104">
            <Image
              src={sample}
              alt="CAT-C academic library"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-x-0 bottom-0 bg-accent/85 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow">
                CAT-C
              </p>
              <p className="mt-2 font-alt text-xl font-bold text-panel sm:text-2xl">
                Discover. Explore. Learn.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-accent p-6 text-panel sm:p-8 md:p-10 lg:p-12">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-yellow" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow">
                Our Collections
              </p>
            </div>

            <h3 className="mt-6 font-alt text-2xl font-bold leading-tight sm:text-3xl">
              A home for academic research and ideas.
            </h3>

            <p className="mt-5 text-sm leading-7 text-panel/75">
              The CAT-C Thesis Collection brings together research and thesis
              works from various college programs in one centralized platform.
              Browse academic works, discover relevant studies, and explore the
              research produced within the institution.
            </p>

            <div className="mt-8">
              <Link
                href="/theses"
                onClick={() => setIsNavLoading(true)}
                className="group inline-flex w-fit items-center gap-3 rounded-lg bg-yellow px-5 py-3 text-sm font-bold text-accent transition-all duration-200 hover:bg-panel active:scale-[0.98]"
              >
                Explore the Collection
                <BiChevronRight className="text-lg transition-transform duration-200 group-hover:translate-x-1 group-active:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
