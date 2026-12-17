import type { Metadata } from "next";
import About from "../components/About";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, skills and education of Emmanuel Bamiduro, software engineer focused on Flutter, Node.js and Next.js.",
};

export default function Page() {
  return <About />;
}
