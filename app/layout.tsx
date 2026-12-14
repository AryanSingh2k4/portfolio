import "@fontsource-variable/eb-garamond/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/caveat/index.css";
import "@fontsource/permanent-marker/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import { Navigation, End } from "./shell";
import { themeOptions } from "./themes";
import "./ink.css";
import "./landscapes.css";
export const metadata = {
  title: {
    default: "Aryan Singh | AI, Cybersecurity & Web Development",
    template: "%s · Aryan Singh",
  },
  description:
    "Aryan Singh builds AI applications, cybersecurity tools, and web platforms.",
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const theme=document.documentElement.dataset;theme.sky=localStorage.sky==='night'?'night':'day';theme.scene=${JSON.stringify(themeOptions)}.includes(localStorage.scene)?localStorage.scene:'coder'}catch{}`,
          }}
        />
        <a className="skipLink" href="#main">
          Skip to content
        </a>
        <Navigation />
        {children}
        <End />
      </body>
    </html>
  );
}
