export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="section-label">
      <span className="section-label-index">{index}</span>
      <span className="section-label-line" data-label-line aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
