
import "./CodeInspector.css";

interface CodeInspectorProps {
  currentLine?: number;
  lines: string[];
}

export default function CodeInspector({
  currentLine,
  lines,
}: CodeInspectorProps) {
  return (
    <section className="code-inspector">
      <div className="inspector-header">
        <div>
          <span className="eyebrow">SOURCE CODE</span>
          <h3>Code Inspector</h3>
        </div>
        <span className="language-badge">PSEUDOCODE</span>
      </div>

      <div className="code-window">
        {lines.map((line, index) => {
          const lineNumber = index + 1;
          const isActive = currentLine === lineNumber;

          return (
            <div
              key={lineNumber}
              className={`code-line ${isActive ? "active" : ""}`}
            >
              <span className="line-number">{lineNumber}</span>
              <code>{line}</code>
              {isActive && (
                <span className="execution-marker">●</span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
    