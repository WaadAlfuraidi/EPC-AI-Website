import type { Metadata } from "next";
import Dataset from "@/components/pages/Dataset";
export const metadata: Metadata = { title: "Dataset and Limitations", description: "The EDCS dataset, simulation context (Kuala Lumpur) and the limitations of the research." };
export default function Page() { return <Dataset />; }
