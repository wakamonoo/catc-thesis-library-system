"use client";
import { MdAdd, MdClose, MdPictureAsPdf, MdRemove } from "react-icons/md";
import Logo from "@/assets/catc-logo.jpg";
import Image from "next/image";
import { useContext, useState } from "react";
import { ProgramContext } from "@/context/programContext";
import ActionButton from "../buttons/actionButton";
import RegularButton from "../buttons/regularButton";
import { RiImage2Fill } from "react-icons/ri";
import {
  YearPicker,
  YearPickerTrigger,
  YearPickerContent,
} from "@/components/year-picker";
import SecondaryButton from "../buttons/secondaryButton";

export default function AddThesisModal({ onClose, onSubmit, errorMessage }) {
  const { programs } = useContext(ProgramContext);
  const [validationError, setValidationError] = useState("");
  const [title, setTitle] = useState("");
  const [authors, setAuthors] = useState("");
  const [program, setProgram] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [previewPages, setPreviewPages] = useState([""]);
  const [keywords, setKeywords] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [file, setFile] = useState(null);

  const handleSubmit = () => {
    const authorList = authors
      .split(",")
      .map((author) => author.trim())
      .filter(Boolean);

    const keywordList = keywords
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean);

    if (
      !title.trim() ||
      !authorList.length ||
      !program ||
      !educationLevel ||
      !academicYear.trim() ||
      !previewPages.length ||
      previewPages.some((page) => !page) ||
      !keywordList.length ||
      !coverImage ||
      !file
    ) {
      setValidationError("Please complete all fields.");
      return;
    }

    setValidationError("");

    onSubmit({
      title: title.trim(),
      authors: authorList,
      program: program.trim(),
      educationLevel: educationLevel.trim(),
      academicYear: academicYear.trim(),
      previewPages: previewPages.join(", "),
      keywords: keywordList,
      coverImage,
      file,
    });
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-150 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl h-[80vh] overflow-y-auto custom-scroll rounded-2xl border border-(--color-panel)/10 bg-accent shadow-2xl"
      >
        <div className="flex items-center justify-end px-4 pt-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-all duration-200 group hover:bg-(--color-panel) active:bg-(--color-panel) shrink-0"
          >
            <MdClose className="text-xl text-panel transition-all duration-20 group-hover:text-(--color-accent) group-active:text-(--color-accent)" />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center px-4">
          <div className="w-14 h-auto shrink-0">
            <Image
              src={Logo}
              alt="CAT-C Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="mt-2 text-base text-panel uppercase font-semibold tracking-widest">
            Add New Thesis
          </p>
          <span className="text-xs text-center text-muted">
            Expand the library with new academic research
          </span>
        </div>

        <div className="flex flex-col gap-2 items-center justify-center p-4">
          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="thesis-title"
              className="text-sm font-medium text-panel"
            >
              Title
            </label>
            <input
              id="thesis-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter full thesis title"
              required
              className="w-full rounded-lg bg-panel px-4 py-2 text-sm text-normal outline-none placeholder:text-muted"
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="thesis-authors"
              className="text-sm font-medium text-panel"
            >
              Authors
            </label>
            <input
              id="thesis-authors"
              type="text"
              value={authors}
              onChange={(e) => setAuthors(e.target.value)}
              placeholder="eg. Juan Dela Cruz, Jose Rizal"
              required
              className="w-full rounded-lg bg-panel px-4 py-2 text-sm text-normal outline-none placeholder:text-muted"
            />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="thesis-program"
              className="text-sm font-medium text-panel"
            >
              Program
            </label>

            <select
              id="thesis-program"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              required
              className="w-full cursor-pointer px-4 py-2 border border-border bg-panel rounded-lg outline-none"
            >
              <option value="" disabled>
                Select a program
              </option>

              {programs.map((program) => (
                <option
                  key={program.id}
                  value={program.title}
                  className="text-normal truncate"
                >
                  {program.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="thesis-education-level"
              className="text-sm font-medium text-panel"
            >
              Education Level
            </label>

            <select
              id="thesis-education-level"
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value)}
              required
              className="w-full px-4 py-2 bg-panel rounded-lg outline-none"
            >
              <option value="" disabled>
                Select a education level
              </option>

              <option
                value="Senior High School"
                className="text-normal truncate"
              >
                Senior High School
              </option>
              <option value="College" className="text-normal truncate">
                College
              </option>
            </select>
          </div>

          <div className="flex w-full gap-2">
            <div className="flex flex-col gap-2 w-full">
              <label className="text-sm font-medium text-panel">
                Academic Year
              </label>

              <YearPicker
                mode="single"
                value={academicYear ? Number(academicYear) : null}
                onValueChange={(year) => setAcademicYear(String(year))}
                maxYear={new Date().getFullYear()}
              >
                <YearPickerTrigger
                  placeholder="Select Academic Year"
                  className="w-full h-10 justify-start rounded-lg border-0 bg-panel px-4 text-sm text-normal shadow-none hover:bg-panel data-empty:text-muted"
                />

                <YearPickerContent className="z-200" />
              </YearPicker>
            </div>

            <div className="flex flex-col gap-2 w-full">
              <label className="text-sm font-medium text-panel">
                Preview Pages
              </label>

              {previewPages.map((page, index) => (
                <div key={index} className="flex w-full gap-2">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={page}
                    onChange={(e) => {
                      const value = e.target.value;

                      if (
                        value === "" ||
                        (Number(value) >= 1 && Number.isInteger(Number(value)))
                      ) {
                        setPreviewPages((currentPages) =>
                          currentPages.map((currentPage, i) =>
                            i === index ? value : currentPage,
                          ),
                        );
                      }
                    }}
                    placeholder={`Page ${index + 1}`}
                    required
                    className="w-full rounded-lg bg-panel px-4 py-2 text-sm text-normal outline-none placeholder:text-muted"
                  />

                  {previewPages.length >= 2 && (
                    <SecondaryButton
                      onClick={() =>
                        setPreviewPages((currentPages) =>
                          currentPages.filter((_, i) => i !== index),
                        )
                      }
                    >
                      <MdRemove className="text-sm text-panel shrink-0" />
                    </SecondaryButton>
                  )}
                </div>
              ))}

              <div className="ml-auto w-fit">
                <SecondaryButton
                  onClick={() =>
                    setPreviewPages((currentPages) => [...currentPages, ""])
                  }
                >
                  <MdAdd className="text-sm text-panel shrink-0" />
                  <p className="text-xs text-panel font-bold">Add More</p>
                </SecondaryButton>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label
              htmlFor="thesis-keywords"
              className="text-sm font-medium text-panel"
            >
              Keywords
            </label>
            <input
              id="thesis-keywords"
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. library management, information systems"
              required
              className="w-full rounded-lg bg-panel px-4 py-2 text-sm text-normal outline-none placeholder:text-muted"
            />
          </div>

          <label
            htmlFor="coverImageUpload"
            className="w-full cursor-pointer flex gap-4 items-center justify-center p-4 border border-dashed border-(--color-panel)"
          >
            {coverImage ? (
              <img
                src={URL.createObjectURL(coverImage)}
                alt={coverImage.name}
                className="w-20 h-20 object-cover rounded-lg shrink-0"
              />
            ) : (
              <RiImage2Fill className="text-4xl text-muted shrink-0" />
            )}
            <div className="flex flex-col justify-center items-start flex-1 w-0 min-w-0">
              <p className="mt-2 text-sm font-bold text-yellow">
                Add Cover Image
              </p>
              <div className="mt-2 max-w-full rounded-md bg-panel p-2 transition-all duration-200 hover:bg-(--color-panel)/80 active:bg-(--color-panel)/80">
                <p className="truncate text-xs font-semibold text-normal">
                  {coverImage
                    ? coverImage.name
                    : "Choose file - No file chosen"}
                </p>
              </div>
              <span className="mt-2 text-xs text-muted">Maximum of 50mb</span>
            </div>
          </label>

          <input
            id="coverImageUpload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const selectedCoverImage = e.target.files?.[0] ?? null;
              setCoverImage(selectedCoverImage);
            }}
          />

          <label
            htmlFor="fileUpload"
            className="w-full cursor-pointer flex gap-4 items-center justify-center p-4 border border-dashed border-(--color-panel)"
          >
            <MdPictureAsPdf className="text-4xl text-muted shrink-0" />
            <div className="flex flex-col justify-center items-start flex-1 w-0 min-w-0">
              <p className="mt-2 text-sm font-bold text-yellow">
                Attach Thesis File
              </p>
              <div className="mt-2 max-w-full rounded-md bg-panel p-2 transition-all duration-200 hover:bg-(--color-panel)/80 active:bg-(--color-panel)/80">
                <p className="truncate text-xs font-semibold text-normal">
                  {file ? file.name : "Choose file - No file chosen"}
                </p>
              </div>
              <span className="mt-2 text-xs text-muted">Maximum of 50mb</span>
            </div>
          </label>

          <input
            id="fileUpload"
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => {
              const selectedFile = e.target.files?.[0] ?? null;
              setFile(selectedFile);
            }}
          />

          {(validationError || errorMessage) && (
            <p className="mt-2 text-xs w-full text-error text-center">
              {validationError || errorMessage}
            </p>
          )}

          <div className="mt-4 ml-auto flex gap-2 w-fit">
            <RegularButton onClick={onClose}>
              <p className="text-sm text-normal font-bold tracking-wide">
                Cancel
              </p>
            </RegularButton>
            <ActionButton onClick={handleSubmit}>
              <p className="text-sm text-normal font-bold tracking-wide">
                Submit
              </p>
            </ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}
