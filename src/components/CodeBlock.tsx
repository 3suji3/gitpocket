import { useState } from "react";

interface CodeBlockProps {
  lines: string[];
  label?: string;
}

export function CodeBlock({ lines, label }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const codeText = lines.join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = codeText;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="code-block">
      {label && <span className="code-label">{label}</span>}
      <button className={`copy-btn ${copied ? "copy-btn-ok" : ""}`} onClick={handleCopy} title="복사">
        {copied ? "✓ 복사됨" : "⎘ 복사"}
      </button>
      <pre className="code-pre">
        {lines.map((line, i) =>
          line.startsWith("#") ? (
            <span key={i} className="code-comment">{line}{"\n"}</span>
          ) : line === "" ? (
            <span key={i}>{"\n"}</span>
          ) : (
            <span key={i} className="code-line">{line}{"\n"}</span>
          )
        )}
      </pre>
    </div>
  );
}
