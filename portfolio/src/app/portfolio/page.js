import Link from "next/link";
import Contents from "../Contents";
import { links } from "../files";

export const metadata = { title: "Rachit Das — AI/ML Engineer" };
const sections = ["About", "Experience", "Projects", "Research", "Contact"];

export default function Portfolio() {
  return (
    <main className="reader">
      <a className="skip" href="#about">
        Skip to content
      </a>
      <nav aria-label="Portfolio">
        <Link href="/">← Rachintosh</Link>
        {sections.slice(1).map((name) => (
          <a key={name} href={"#" + name.toLowerCase()}>
            {name}
          </a>
        ))}
        <a href={links.Resume}>Resume (PDF)</a>
      </nav>
      {sections.map((name) => (
        <div key={name} className="content" id={name.toLowerCase()}>
          {name !== "About" && <h2 className="chapter">{name}</h2>}
          <Contents name={name} />
        </div>
      ))}
    </main>
  );
}
