"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { skills } from "./data";

export default function SkillIndex() {
  const [active, setActive] = useState(skills[0].id);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chapters = skills.map(({ id }) => document.getElementById(id)!);
    const read = () => {
      let current = chapters[0];
      for (const section of chapters) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.32)
          current = section;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2)
        current = chapters[chapters.length - 1];
      setActive(current.id);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  useEffect(() => {
    const el = rail.current;
    const item = el?.querySelector<HTMLElement>("[aria-current]");
    if (item && el.scrollWidth > el.clientWidth) {
      el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2 });
    }
  }, [active]);

  return (
    <div role="navigation" aria-label="Skill categories" className="skillIndex" ref={rail}>
      {skills.map(({ id, name }, index) => (
        <a key={id} href={"#" + id} aria-current={id === active ? "location" : undefined}>
          <small>0{index + 1}</small> {name} <ArrowRight size={19} />
        </a>
      ))}
    </div>
  );
}
