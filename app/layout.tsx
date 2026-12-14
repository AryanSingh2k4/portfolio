import "@fontsource-variable/eb-garamond/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/caveat/index.css";
import "@fontsource/permanent-marker/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import { Navigation, End } from "./shell";
import { themeOptions } from "./themes";
import "./ink.css";
import "./landscapes.css";
import "./living.css";
import LivingMargins from "./living-margins";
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
            __html: `(()=>{
              const theme=document.documentElement.dataset;
              const scenes=${JSON.stringify(themeOptions)};
              const params=new URLSearchParams(location.search);
              const scene=params.get("scene"),sky=params.get("sky");
              theme.scene="coder";
              theme.sky="day";
              try {
                if(scenes.includes(localStorage.scene))theme.scene=localStorage.scene;
                if(localStorage.sky==="night")theme.sky="night";
              } catch {}
              if(scenes.includes(scene))theme.scene=scene;
              if(sky==="day"||sky==="night")theme.sky=sky;
            })()`,
          }}
        />
        <a className="skipLink" href="#main">
          Skip to content
        </a>
        <Navigation />
        <LivingMargins />
        {children}
        <End />
      </body>
    </html>
  );
}
