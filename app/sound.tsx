"use client";
import { useRef, useState, useEffect } from "react";

// A looping electric piano progression with a delayed upper voice.
function createTrack() {
  const audio = new AudioContext();
  const out = audio.createGain(),
    echo = audio.createDelay(),
    wet = audio.createGain();
  out.gain.value = 0.17;
  out.connect(audio.destination);
  echo.delayTime.value = 0.57;
  wet.gain.value = 0.23;
  echo.connect(wet);
  wet.connect(out);
  wet.connect(echo);
  // Let any ringing notes decay naturally as a new scene takes over.
  const arrangements: Record<
    string,
    { length: number; chords: number[][]; melody: number[]; echo: number }
  > = {
    temple: {
      length: 4.2,
      echo: 0.69,
      chords: [
        [38, 57, 62, 65, 69],
        [34, 53, 60, 62, 65],
        [36, 55, 60, 65, 67],
        [33, 52, 57, 62, 64],
      ],
      melody: [3, 4, 2, 1],
    },
    beacon: {
      length: 3.6,
      echo: 0.6,
      chords: [
        [43, 50, 59, 62, 69],
        [38, 57, 62, 66, 69],
        [40, 55, 59, 62, 67],
        [36, 55, 60, 64, 67],
      ],
      melody: [1, 3, 4, 3],
    },
    orbit: {
      length: 5,
      echo: 0.83,
      chords: [
        [36, 55, 59, 64, 71],
        [35, 54, 62, 66, 69],
        [33, 52, 60, 64, 71],
        [29, 48, 57, 64, 67],
      ],
      melody: [4, 1, 3, 2],
    },
  };
  const original = {
    length: 3.2,
    echo: 0.57,
    melody: [2, 4, 3],
    chords: [
      [41, 57, 60, 64, 67],
      [40, 55, 59, 62, 67],
      [38, 53, 57, 60, 64],
      [36, 52, 55, 59, 62],
    ],
  };
  let t = audio.currentTime + 0.06,
    bar = 0;
  function note(midi: number, start: number, amp: number, length: number) {
    const tone = audio.createOscillator(),
      gain = audio.createGain();
    tone.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(amp, start + 0.034);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    tone.connect(gain);
    gain.connect(out);
    gain.connect(echo);
    tone.start(start);
    tone.stop(start + length);
  }
  function queue() {
    while (t < audio.currentTime + 1) {
      const {
        chords,
        melody,
        length,
        echo: delay,
      } = arrangements[document.documentElement.dataset.scene ?? ""] ??
      original;
      echo.delayTime.setTargetAtTime(delay, t, 0.18);
      const chord = chords[bar % chords.length];
      chord.forEach((n, i) => note(n, t + i * 0.038, i ? 0.17 : 0.36, 4.4));
      melody.forEach((i, j) =>
        note(chord[i] + 12, t + [0.87, 1.64, 2.46, 3.18][j], 0.085, 2.1),
      );
      t += length;
      bar++;
    }
  }
  queue();
  const id = setInterval(queue, 350);
  return {
    audio,
    dispose: () => {
      clearInterval(id);
      audio.close();
    },
  };
}
export default function Sound() {
  const track = useRef<ReturnType<typeof createTrack> | null>(null);
  const [playing, set] = useState(false);
  useEffect(() => () => track.current?.dispose(), []);
  async function toggle() {
    const { audio } = (track.current ??= createTrack());
    if (playing) await audio.suspend();
    else await audio.resume();
    set(audio.state === "running");
  }
  return (
    <button
      className="sound"
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
      title={playing ? "Pause music" : "Play music"}
      onClick={toggle}
    >
      {[7, 16, 23, 12, 18, 8].map((h, i) => (
        <i key={i} style={{ height: h, animationDelay: -i * 0.13 + "s" }} />
      ))}
    </button>
  );
}
