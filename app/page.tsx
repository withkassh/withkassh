import Nav from "@/components/Nav";
import MagnetBoard from "@/components/MagnetBoard";
import About from "@/components/About";
import YarnPlay from "@/components/YarnPlay";
import Work from "@/components/Work";
import Writing from "@/components/Writing";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import GitHubGraph from "@/components/GitHubGraph";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="container">
      <Nav />
      <MagnetBoard />
      <About />
      <YarnPlay />
      <Work />
      <Writing />
      <Stack />
      <Contact />
      <GitHubGraph />
      <Footer />
    </main>
  );
}
