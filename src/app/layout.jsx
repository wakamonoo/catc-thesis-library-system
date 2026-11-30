import "./globals.css";
import { NavigationProvider } from "@/context/navigationContext";
import { AuthenticationProvider } from "@/context/authenticationContext";
import { ProgramProvider } from "@/context/programContext";
import { ThesisProvider } from "@/context/thesisContext";
import { LoaderProvider } from "@/context/loaderContext";
import { SearchProvider } from "@/context/searchContext";
import { EducationLevelProvider } from "@/context/educationLevelContext";
import { AccountProvider } from "@/context/accountContext";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata = {
  title: "CATC | Thesis Library System",
  description: "Thesis library system of CAT College",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cn("scroll-smooth", "font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col">
        <AuthenticationProvider>
          <AccountProvider>
            <LoaderProvider>
              <NavigationProvider>
                <ThesisProvider>
                  <ProgramProvider>
                    <EducationLevelProvider>
                      <SearchProvider>{children}</SearchProvider>
                    </EducationLevelProvider>
                  </ProgramProvider>
                </ThesisProvider>
              </NavigationProvider>
            </LoaderProvider>
          </AccountProvider>
        </AuthenticationProvider>
      </body>
    </html>
  );
}
