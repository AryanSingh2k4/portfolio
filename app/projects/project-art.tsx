import { memo } from "react";
import { Stage } from "./drawing";
import { Conversation, Reservation, Review, Scan } from "./featured";
import { Dictate, Agents, Jobs, Tree } from "./engineering";
import { Drift, Transfer, Portfolio } from "./devices";
import { Shopping, Ticket } from "./commerce";
import { MapScene, Calendar, Inbox, Registry } from "./services";
function Workflow({ id }: { id: string }) {
  switch (id) {
    case "careflow":
    case "CodeBot":
      return <Conversation id={id} />;
    case "restaurant-reservation-ai":
      return <Reservation />;
    case "sentinel":
      return <Review />;
    case "AICTE-Scrutiny-Dashboard":
      return <Scan />;
    case "aethrflow":
      return <Dictate />;
    case "vulcan":
    case "opencode-mobile":
      return <Agents mobile={id === "opencode-mobile"} />;
    case "Job-Seeker":
    case "job-seeker-website":
      return <Jobs tour={id === "job-seeker-website"} />;
    case "CodeMorph":
    case "git-demo-project":
      return <Tree git={id === "git-demo-project"} />;
    case "drift":
    case "drift-web":
      return <Drift web={id === "drift-web"} />;
    case "drop-line":
      return <Transfer />;
    case "into-the-woods":
    case "vulnerableapp":
    case "PixelFinds":
      return <Shopping id={id} />;
    case "NFTicketing":
      return <Ticket />;
    case "portfolio":
      return <Portfolio />;
    case "sahayata":
    case "NexusSecure":
      return <MapScene intel={id === "NexusSecure"} />;
    case "smart-roster-management-system":
    case "Study-Quest":
      return <Calendar study={id === "Study-Quest"} />;
    case "PhishAware":
    case "register":
      return <Inbox domain={id === "register"} />;
    case "models.dev":
      return <Registry />;
  }
}
function ProjectArt({ id }: { id: string }) {
  return (
    <Stage id={id}>
      <Workflow id={id} />
    </Stage>
  );
}
export default memo(ProjectArt);
