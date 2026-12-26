import type { Metadata } from "next";
import Models from "@/components/pages/Models";
export const metadata: Metadata = { title: "AI Models and Methodology", description: "The regression, classification and deep-learning models used in the EPC AI research and the methodology flow." };
export default function Page() { return <Models />; }
