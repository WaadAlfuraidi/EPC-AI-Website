import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

const desc = "EPC AI: a graduation research project that uses machine learning to explore how courtyard architecture (L, U and O shapes) relates to building energy load. Includes an interactive demo, scenario comparison and the real research results.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://epc-ai.vercel.app"),
  title: { default: "EPC AI | Energy Prediction Based on Outdoor Courtyards Architecture", template: "%s | EPC AI" },
  description: desc,
  keywords: ["building energy prediction", "courtyard architecture", "machine learning", "XGBoost", "EDCS dataset", "graduation project", "التنبؤ بالطاقة", "الأفنية"],
  openGraph: { title: "EPC AI: Energy Prediction Based on Outdoor Courtyards Architecture", description: desc, type: "website", locale: "ar_SA", alternateLocale: ["en_US"], siteName: "EPC AI" },
  twitter: { card: "summary", title: "EPC AI", description: desc },
};
export const viewport: Viewport = { themeColor: "#2E4A3B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
