import type { Metadata } from "next";
import Compare from "@/components/pages/Compare";
export const metadata: Metadata = { title: "Design Comparison Studio", description: "Compare up to three courtyard design scenarios using clearly labelled simulated reference values." };
export default function Page() { return <Compare />; }
