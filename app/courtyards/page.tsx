import type { Metadata } from "next";
import Courtyards from "@/components/pages/Courtyards";
export const metadata: Metadata = { title: "Courtyard Design Studio", description: "Explore the L-, U- and O-shaped courtyard configurations studied in the EPC AI research, with dataset statistics." };
export default function Page() { return <Courtyards />; }
