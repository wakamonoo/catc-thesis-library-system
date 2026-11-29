import { NavigationContext } from "@/context/navigationContext";
import { useContext, useEffect, useRef } from "react";
import { FaUser } from "react-icons/fa";
import PrimaryButton from "../buttons/primaryButton";
import { FaRightFromBracket } from "react-icons/fa6";
import { AuthenticationContext } from "@/context/authenticationContext";
import { AccountContext } from "@/context/accountContext";

export default function MenuOptions({
  getInitial,
  setShowMenuOptions,
  menuOptionsButtonRef,
}) {
  const {
    active,
    handleHomeClick,
    handleFeaturedClick,
    handleProgramsClick,
    handleAboutClick,
  } = useContext(NavigationContext);
  const { isSignedIn, setShowSignInModal, setShowSignOutModal } = useContext(
    AuthenticationContext,
  );
  const { account } = useContext(AccountContext);
  const divRef = useRef(null);

  useEffect(() => {
    function handleOutClick(e) {
      if (
        divRef.current &&
        !divRef.current.contains(e.target) &&
        menuOptionsButtonRef.current &&
        !menuOptionsButtonRef.current.contains(e.target)
      ) {
        setShowMenuOptions(false);
      }
    }
    document.addEventListener("pointerdown", handleOutClick);
    return () => {
      document.removeEventListener("pointerdown", handleOutClick);
    };
  }, [setShowMenuOptions, menuOptionsButtonRef]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    function handleResize(e) {
      if (e.matches) {
        setShowMenuOptions(false);
      }
    }

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [setShowMenuOptions]);

  return (
    <div
      ref={divRef}
      className="absolute top-12 -right-4 h-fit w-60 bg-accent border border-navy rounded-2xl p-8 shadow-2xl overflow-hidden z-100"
    >
      <div className="flex flex-col gap-4 items-start">
        <button onClick={handleHomeClick} className="cursor-pointer group">
          <p
            className={`font-alt text-sm font-bold transition-all duration-200 group-hover:text-(--color-yellow) group-active:text-(--color-yellow) ${active === "hero" ? "text-yellow" : "text-panel"}`}
          >
            Home
          </p>
        </button>
        <button onClick={handleFeaturedClick} className="cursor-pointer group">
          <p
            className={`font-alt text-sm font-bold transition-all duration-200 group-hover:text-(--color-yellow) group-active:text-(--color-yellow) ${active === "featured" ? "text-yellow" : "text-panel"}`}
          >
            Featured
          </p>
        </button>
        <button onClick={handleProgramsClick} className="cursor-pointer group">
          <p
            className={`font-alt text-sm font-bold transition-all duration-200 group-hover:text-(--color-yellow) group-active:text-(--color-yellow) ${active === "categories" ? "text-yellow" : "text-panel"}`}
          >
            Browse
          </p>
        </button>
        <button onClick={handleAboutClick} className="cursor-pointer group">
          <p
            className={`font-alt text-sm font-bold transition-all duration-200 group-hover:text-(--color-yellow) group-active:text-(--color-yellow) ${active === "about" ? "text-yellow" : "text-panel"}`}
          >
            About
          </p>
        </button>
      </div>
      <div className="flex-1 h-px bg-yellow my-4" />
      <div className="flex flex-col gap-4">
        {account && (
          <div className="flex gap-2 items-center select-none">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow shrink-0">
              <p className="uppercase text-accent text-sm font-semibold">
                {getInitial(account.name)}
              </p>
            </div>
            <p className="text-sm text-panel font-semibold">{account.name}</p>
          </div>
        )}
        {isSignedIn ? (
          <PrimaryButton onClick={() => setShowSignOutModal(true)}>
            <FaRightFromBracket className="text-base text-panel shrink-0" />
            <p className="text-sm text-panel font-bold tracking-wide">
              Sign Out
            </p>
          </PrimaryButton>
        ) : (
          <PrimaryButton onClick={() => setShowSignInModal(true)}>
            <FaUser className="text-base text-panel shrink-0" />
            <p className="text-sm text-panel font-bold tracking-wide">
              Sign In
            </p>
          </PrimaryButton>
        )}
      </div>
    </div>
  );
}
