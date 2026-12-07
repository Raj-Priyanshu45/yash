import { marqueeItems } from "../lib/content";

export function Marquee() {
  const group = (
    <div className="marquee-group" aria-hidden="true">
      {marqueeItems.map((item) => (
        <span className="marquee-item" key={item}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-track">
        {group}
        {group}
      </div>
    </div>
  );
}
