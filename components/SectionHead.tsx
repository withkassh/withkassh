export default function SectionHead({
  title,
  count,
  note,
  right,
}: {
  title: string;
  count?: number;
  note?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="section-head">
      <h2>
        {title}
        {typeof count === "number" && <sup>({String(count).padStart(2, "0")})</sup>}
      </h2>
      {right ?? (note && <span className="section-note">{note}</span>)}
    </div>
  );
}
