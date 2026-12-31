
import { useState } from "react";
import { Play, Shuffle, Dices } from "lucide-react";
import "./ArrayInput.css";

interface ArrayInputProps {
  onApply: (values: number[]) => void;
}

export default function ArrayInput({ onApply }: ArrayInputProps) {
  const [input, setInput] = useState("8, 3, 5, 1, 9, 2, 7, 4");
  const [error, setError] = useState("");

  const tokens = input.trim().split(/[\s,]+/).filter(Boolean);

  const previewValues = tokens.map(Number);

  const previewValid =
    tokens.length >= 2 &&
    tokens.length <= 30 &&
    previewValues.every(
      (value) =>
        Number.isInteger(value) &&
        value >= -999 &&
        value <= 999
    );

  const parseArray = (): number[] | null => {
    if (tokens.length < 2) {
      setError("Enter at least 2 numbers.");
      return null;
    }

    if (tokens.length > 30) {
      setError("Maximum array size is 30.");
      return null;
    }

    if (!previewValid) {
      setError("Enter valid integers between -999 and 999.");
      return null;
    }

    setError("");
    return previewValues;
  };

  const applyArray = () => {
    const values = parseArray();
    if (values) onApply(values);
  };

  const generateRandom = () => {
    const size = Math.floor(Math.random() * 7) + 5;

    const values = Array.from(
      { length: size },
      () => Math.floor(Math.random() * 90) + 10
    );

    setInput(values.join(" "));
    setError("");
    onApply(values);
  };

  const shuffleArray = () => {
    const values = parseArray();
    if (!values) return;

    for (let i = values.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }

    setInput(values.join(" "));
    onApply(values);
  };

  return (
    <section className="array-input-panel">
      <div className="array-input-heading">
        <div>
          <span className="eyebrow">CUSTOM DATA</span>
          <h3>Array Configuration</h3>
        </div>
        <span className="input-limit">MAX 30 ELEMENTS</span>
      </div>

      <textarea
        className="array-editor"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setError("");
        }}
        placeholder={"Enter numbers...\nExample:\n8 3 5 1\n9 2 7 4"}
        rows={3}
        spellCheck={false}
      />

      <div className="array-editor-info">
        <span>{tokens.length} elements detected</span>
        <span>
          {previewValid ? "Valid input" : "Check input"}
        </span>
      </div>

      <div className="array-preview">
        {previewValid ? (
          previewValues.map((value, index) => (
            <span className="array-preview-item" key={index}>
              {value}
            </span>
          ))
        ) : (
          <span className="array-preview-placeholder">
            Your array preview will appear here.
          </span>
        )}
      </div>

      {error && <p className="array-input-error">{error}</p>}

      <div className="array-input-controls">
        <button className="apply-array-button" onClick={applyArray}>
          <Play size={15} />
          Apply Array
        </button>

        <button onClick={generateRandom}>
          <Dices size={15} />
          Random Array
        </button>

        <button onClick={shuffleArray}>
          <Shuffle size={15} />
          Shuffle
        </button>
      </div>

      <p className="array-input-hint">
        Separate values using commas, spaces, or new lines.
      </p>
    </section>
  );
}
