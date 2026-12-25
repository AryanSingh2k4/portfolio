"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { motto } from "./notes";
import { useSceneChoice } from "./use-scene-choice";
import { thumbnail } from "./themes";
import "./postcard.css";

const messages: Record<string, string> = {
  coder:
    "I was going to put a few links here. Then I wrote a terminal. You can probably guess how the rest of this site happened.",
  knight:
    "I gave the knight a quiet place to rest. A few of the petals actually land on his shoulder. I spent longer on that than I’d care to admit.",
  ronin:
    "The more you larp, the less you larp. At some point you look up and the thing you were pretending to know how to build is running.",
  alchemist:
    "My favorite experiment is to switch the model off. What can the rest of the system still do?",
  temple:
    "There’s a little bit of code just for the maple leaves. Move your cursor through them on the home page.",
  beacon:
    "My favorite part of Drop Line is the last inch. A file leaves one screen and turns up on the one right beside it.",
  winterfell:
    "Winter is coming. I’d like to know whether the backup works before the first snow falls.",
  orbit:
    "I like the questions that survive a successful demo. What happens on the fifty-first query?",
};

export default function Postcard() {
  const [scene] = useSceneChoice();
  const [back, flip] = useState(false);
  return (
    <button
      type="button"
      className="postcard lead"
      aria-label={
        back ? "Show postcard illustration" : "Read postcard from Aryan"
      }
      aria-expanded={back}
      onClick={() => flip(!back)}
    >
      <span className="postcardPaper">
        <span className="printFront" aria-hidden={back}>
          <span className="printPicture" />
          <span className="printCaption hand" lang="la">
            {motto}
          </span>
        </span>
        <span className="printBack" aria-hidden={!back}>
          <span className="postmark">
            <span>
              From Aryan
              <br />
              To the curious
            </span>
            <span className="stamp" style={thumbnail(scene)} />
            <svg
              viewBox="0 0 147 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="98" cy="35" r="32" />
              <circle cx="98" cy="35" r="27" />
              {[0, 8, 16].map((n) => (
                <path
                  key={n}
                  transform={"translate(0 " + n + ")"}
                  d="M2 20C24 2 42 44 74 20S110 9 119 22"
                />
              ))}
              <path d="M77 47h42m-37 5h32" />
            </svg>
          </span>
          <span className="postMessage">{messages[scene]}</span>
          <span className="signature">Aryan</span>
        </span>
      </span>
      <span className="flipHint">
        <RotateCw size={15} />
        {back ? "See the illustration" : "Turn me over"}
      </span>
    </button>
  );
}
