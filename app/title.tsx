export default function Title({ text }: { text: string }) {
  return (
    <h1 aria-label={text}>
      {text.split("").map((c, i) => (
        <span className="letter" aria-hidden key={i}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
      <span className="letter period" aria-hidden>
        .
      </span>
    </h1>
  );
}
