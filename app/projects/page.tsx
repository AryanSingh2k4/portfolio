import Title from "../title";
import Gallery from "./gallery";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (
    <section className="inner collection">
      <div className="collectionTitle">
        <Title text="Projects" />
        <p className="buildNote">
          The best way to learn is to{" "}
          <span>
            build.
            <svg
              viewBox="0 0 100 65"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 52 Q36 46 81 50 Q48 50 14 57 Q42 53 60 56"
                pathLength="1"
              />
              <path d="M73 14l5-10m4 17 13-8m-9 18 10-1" pathLength="1" />
            </svg>
          </span>
        </p>
      </div>
      <Gallery />
    </section>
  );
}
