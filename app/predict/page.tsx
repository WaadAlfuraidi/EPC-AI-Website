import type { Metadata } from "next";
import Predict from "@/components/pages/Predict";
export const metadata: Metadata = { title: "Prediction Studio (Demo)", description: "Interactive demonstration of courtyard energy-load exploration using real simulated EDCS reference values. Not a trained-model output." };
export default function Page() { return <Predict />; }
