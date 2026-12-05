import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span>Built by Kassh (and a cat)</span>
    </footer>
  );
}
