
import "./VariableInspector.css";

type VariableValue = number | boolean | string;

interface VariableInspectorProps {
  variables?: Record<string, VariableValue>;
}

export default function VariableInspector({
  variables,
}: VariableInspectorProps) {
  const entries = Object.entries(variables ?? {});

  return (
    <section className="variable-inspector">
      <div className="inspector-header">
        <div>
          <span className="eyebrow">RUNTIME DATA</span>
          <h3>Variable Inspector</h3>
        </div>

        <span className="variable-count">
          {entries.length} VARIABLES
        </span>
      </div>

      {entries.length === 0 ? (
        <div className="variables-empty">
          <p>Waiting for execution...</p>
          <span>Start the simulation to inspect variables.</span>
        </div>
      ) : (
        <div className="variable-grid">
          {entries.map(([name, value]) => (
            <div className="variable-card" key={name}>
              <span className="variable-name">{name}</span>
              <strong className="variable-value">
                {String(value)}
              </strong>
              <span className="variable-type">
                {typeof value}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
