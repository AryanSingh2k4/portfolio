import repos from "./repos.json";
import { info } from "./data";
import { github } from "./social";
import { ArrowUpRight, CodeXml } from "lucide-react";
export function Links({ item }: { item: (typeof repos)[number] }) {
  return (
    <div className="out">
      <a href={github + "/" + item.name} target="_blank">
        <CodeXml />
        Source
      </a>
      {item.homepage && (
        <a target="_blank" href={item.homepage}>
          Website <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
export function Stories() {
  return (
    <div className="stories">
      {["careflow", "sentinel", "AICTE-Scrutiny-Dashboard"].map((key, i) => {
        const [name, , body, tools] = info[key],
          item = repos.find((r) => r.name === key)!;
        return (
          <article key={key} className="panel">
            <a
              href={item.homepage}
              target="_blank"
              className="print"
              aria-label={"Open " + name}
            >
              <div style={{ backgroundPositionX: i * 50 + "%" }} />
              <span>
                <ArrowUpRight />
              </span>
            </a>
            <h3>{name}</h3>
            <small>{tools}</small>
            <p>{body}</p>
            <Links item={item} />
          </article>
        );
      })}
    </div>
  );
}
