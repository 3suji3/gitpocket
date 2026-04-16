import { GitItem, DangerLevel } from "../data/gitItems";

interface GitCardProps {
  item: GitItem;
  onClick: () => void;
}

function DangerDot({ level }: { level: DangerLevel }) {
  if (level === "safe") return <span className="danger-dot safe-dot" title="안전">🟢</span>;
  if (level === "caution") return <span className="danger-dot caution-dot" title="주의">🟡</span>;
  return <span className="danger-dot danger-dot-red" title="위험">🔴</span>;
}

export function GitCard({ item, onClick }: GitCardProps) {
  return (
    <div className="card git-card" onClick={onClick}>
      <div className="card-header">
        <span className="card-tag git-tag">{item.category}</span>
        <DangerDot level={item.dangerLevel} />
      </div>
      <h3 className="card-title">{item.title}</h3>
      <p className="card-short">{item.summary}</p>
      <p className="card-analogy">💡 {item.analogy.slice(0, 55)}…</p>
      <div className="card-commands">
        {item.exampleCommands.slice(0, 2).map((cmd, i) => (
          <span key={i} className="cmd-badge">
            {cmd.split("    ")[0].slice(0, 28)}
          </span>
        ))}
      </div>
      <button className="card-detail-btn">자세히 보기 →</button>
    </div>
  );
}
