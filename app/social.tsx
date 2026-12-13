import { Mail } from "lucide-react";
export const mail = "aryanvsingh641@gmail.com";
export const github = "https://github.com/AryanSingh2k4";
export const linkedin = "https://www.linkedin.com/in/aryansingh2k4";
export function Socials() {
  return (
    <div className="socials">
      <a href={github} target="_blank" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.3 1.8 1.3 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.6.3 2.8.2 3.1.7.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.1c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z" />
        </svg>
      </a>
      <a href={linkedin} target="_blank" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2M5 9v10h3V9zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6M10 9v10h3v-5.4c0-2.7 3.5-3 3.5 0V19H20v-6c0-5-5.1-5.1-7-2.6V9z"
            fillRule="evenodd"
          />
        </svg>
      </a>
      <a aria-label="Email" href={"mailto:" + mail}>
        <Mail />
      </a>
    </div>
  );
}
