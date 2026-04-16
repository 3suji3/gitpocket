import { useState, useRef } from "react";
import { gitItems } from "../data/gitItems";

interface TooltipProps {
  children: React.ReactNode;
  conceptId: string;
}

export function Tooltip({ children, conceptId }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState<"top" | "bottom">("top");
  const ref = useRef<HTMLSpanElement>(null);

  const item = gitItems.find((g) => g.id === conceptId);
  if (!item) return <>{children}</>;

  const handleMouseEnter = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setPos(rect.top < 120 ? "bottom" : "top");
    }
    setVisible(true);
  };

  return (
    <span className="tooltip-wrapper" ref={ref}>
      <span
        className="tooltip-trigger"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setVisible(false)}
      >
        {children}
      </span>
      {visible && (
        <span className={`tooltip-box tooltip-${pos}`}>
          <span className="tooltip-name">{item.title}</span>
          <span className="tooltip-short">{item.summary}</span>
        </span>
      )}
    </span>
  );
}
