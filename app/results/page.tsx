import type { Metadata } from "next";
import Results from "@/components/pages/Results";
export const metadata: Metadata = { title: "Research Results", description: "Actual reported regression and classification results, feature importance and courtyard-specific findings." };
export default function Page() { return <Results />; }
