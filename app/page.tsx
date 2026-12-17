import Header from "./components/Header";
import { FeaturedProjects } from "./components/Projects";
import Services from "./components/Services";
import Socials from "./components/Socials";

export default function HomePage() {
  return (
    <>
      <Header />
      <FeaturedProjects />
      <Services />
      <Socials />
    </>
  );
}
