"use client";
import { I18nProvider } from "@/lib/i18n";
import { Footer, Nav } from "./Chrome";
export default function Providers({ children }: { children: React.ReactNode }) {
  return <I18nProvider><a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a><Nav /><main id="main">{children}</main><Footer /></I18nProvider>;
}
