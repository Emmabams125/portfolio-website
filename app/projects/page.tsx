import type { Metadata } from "next";
import ProjectsPage from "../components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Mobile apps and APIs built by Emmanuel Bamiduro with Flutter and Node.js: QR attendance, crypto/finance, dating, restaurant and task-manager apps.",
};

export default function Page() {
  return <ProjectsPage />;
}
