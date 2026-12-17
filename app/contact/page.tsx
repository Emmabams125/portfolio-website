import type { Metadata } from "next";
import Contact from "../components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Emmanuel Bamiduro about Flutter, mobile or full-stack roles and projects.",
};

export default function Page() {
  return <Contact />;
}
