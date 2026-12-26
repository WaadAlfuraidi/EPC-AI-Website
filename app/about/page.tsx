import type { Metadata } from "next";
import About from "@/components/pages/About";
export const metadata: Metadata = { title: "About the Project", description: "Background, problem, aim, objectives and proposed solution of the EPC AI graduation project on courtyard building energy prediction." };
export default function Page() { return <About />; }
