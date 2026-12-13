// Art is grouped into sheets so browsing the archive needs just three requests.
const sheets = [
  {
    file: "stories",
    columns: 3,
    rows: 1,
    ids: ["careflow", "sentinel", "AICTE-Scrutiny-Dashboard"],
  },
  {
    file: "covers-a",
    columns: 4,
    rows: 3,
    ids: [
      "aethrflow",
      "CodeBot",
      "CodeMorph",
      "drift",
      "drift-web",
      "drop-line",
      "git-demo-project",
      "into-the-woods",
      "Job-Seeker",
      "job-seeker-website",
      "NFTicketing",
      "PixelFinds",
    ],
  },
  {
    file: "covers-b",
    columns: 4,
    rows: 3,
    ids: [
      "portfolio",
      "restaurant-reservation-ai",
      "sahayata",
      "smart-roster-management-system",
      "vulcan",
      "vulnerableapp",
      "NexusSecure",
      "opencode-mobile",
      "PhishAware",
      "register",
      "Study-Quest",
    ],
  },
];
export default function ProjectArt({ id }: { id: string }) {
  const sheet = sheets.find((s) => s.ids.includes(id));
  if (!sheet) return null;
  const { file, columns, rows, ids } = sheet,
    index = ids.indexOf(id);
  const x = (100 * (index % columns)) / (columns - 1),
    y = rows === 1 ? 50 : (100 * Math.floor(index / columns)) / (rows - 1);
  return (
    <span aria-hidden="true" className="projectArt">
      <span
        style={{
          backgroundImage:
            "url(/" + file + (file === "stories" ? ".png)" : ".webp)"),
          backgroundSize: columns * 100 + "% " + rows * 100 + "%",
          backgroundPosition: x + "% " + y + "%",
        }}
      />
    </span>
  );
}
