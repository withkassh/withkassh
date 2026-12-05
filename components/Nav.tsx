import { site } from "@/lib/site";

export default function Nav() {
  return (
    <header className="nav">
      <a href="#" className="wordmark">{site.handle}</a>
      <nav>
        <a href="#work">Work</a>
        <a href="#writing">Writing</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
