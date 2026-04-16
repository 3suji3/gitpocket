import { GitError } from "../data/errors";

interface ErrorCardProps {
  error: GitError;
  onClick: () => void;
}

export function ErrorCard({ error, onClick }: ErrorCardProps) {
  return (
    <div className="card error-card" onClick={onClick}>
      <div className="card-header">
        <span className="card-tag error-tag">{error.category}</span>
      </div>
      <h3 className="card-title">{error.title}</h3>
      {error.message && (
        <p className="card-message">{error.message.split("\n")[0]}</p>
      )}
      <p className="card-short">{error.cause.slice(0, 60)}…</p>
      <p className="card-analogy">💡 {error.analogy.slice(0, 55)}…</p>
      <div className="card-commands">
        {error.commands.slice(0, 3).map((cmd) => (
          <span key={cmd} className="cmd-badge">{cmd}</span>
        ))}
      </div>
      <button className="card-detail-btn error-btn">해결 보기 →</button>
    </div>
  );
}
