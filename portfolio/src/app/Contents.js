import Image from "next/image";
import portrait from "../../public/pfp.jpeg";
import { about, projects, jobs, papers, links } from "./files";

export default function Contents({ name, open }) {
  switch (name) {
    case "About":
      return (
        <>
          <Image
            src={portrait}
            width={156}
            height={156}
            alt="Rachit Das"
            className="portrait"
          />
          <h1>Hi, I’m {about.name}.</h1>
          <p>{about.description}</p>
          {open && (
            <div className="actions">
              {["Projects", "Research", "Contact"].map((a) => (
                <button key={a} onClick={() => open(a)}>
                  {a}
                </button>
              ))}
            </div>
          )}
          <h2>Education</h2>
          {about.education.map(({ school, degree }) => (
            <p key={school}>
              <b>{school}</b>
              <br />
              {degree}
            </p>
          ))}
          <h2>Tools I use</h2>
          <p>{new Intl.ListFormat("en").format(about.skills)}.</p>
          <p>{about.achievements}</p>
        </>
      );
    case "Projects":
      return projects.map(([title, text, tools, url]) => (
        <article key={title}>
          <h3>{title}</h3>
          <small>{tools}</small>
          <p>{text}</p>
          <a href={url} target="_blank" rel="noreferrer">
            {url.includes("github") ? "View on GitHub" : "Open Kaggle"} ↗
          </a>
        </article>
      ));
    case "Research":
      return papers.map(([title, date, authors, text, url]) => (
        <article key={title}>
          <small>{date}</small>
          <h3>{title}</h3>
          <i>{authors}</i>
          <p>{text}</p>
          <a href={url} target="_blank" rel="noreferrer">
            Read {title.startsWith("Emergent") ? "report" : "paper"} ↗
          </a>
        </article>
      ));
    case "Experience":
      return jobs.map(([title, role, prev, ...body]) => (
        <article key={title}>
          <h3>{title}</h3>
          <b>{role}</b>
          {prev && <div>{prev}</div>}
          {body.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </article>
      ));
    case "Contact":
      return (
        <>
          <h1>Get in touch</h1>
          {Object.entries(links).map(([k, v]) => (
            <p key={k}>
              <a href={v} target="_blank" rel="noreferrer">
                {k === "Email" ? v.slice(7) : k} ↗
              </a>
            </p>
          ))}
        </>
      );
  }
}
