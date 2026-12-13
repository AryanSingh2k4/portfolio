import { Stories } from "../stories";
import Title from "../title";
import Archive from "./archive";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (
    <section className="inner">
      <Title text="Projects" />
      <Stories />
      <Archive />
    </section>
  );
}
