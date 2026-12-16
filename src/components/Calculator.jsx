import { useState } from "react";
import { measure, dimensions } from "../config/job.mjs";

const fields = {
  length: "Length (ft)",
  width: "Width (ft)",
  height: "Height (ft)",
  coats: "Coats",
  spread: "Spread (ft²/gal)",
};

export default function Calculator() {
  const [values, setValues] = useState(dimensions);
  const [revision, reset] = useState(0);
  const result = measure(values);
  const paint = (n) => n + (n === 1 ? " gallon" : " gallons");
  return (
    <section className="calculator" aria-labelledby="calculator">
      <h3 id="calculator">Try your room dimensions</h3>
      <fieldset key={revision}>
        <legend>
          Use the same coat count and spread rate for both paints.
        </legend>
        {Object.entries(fields).map(([key, label]) => (
          <label key={key}>
            {label}
            <input
              type="number"
              inputMode={key === "coats" ? "numeric" : "decimal"}
              min={key === "coats" ? 1 : 0}
              step={key === "coats" ? 1 : "any"}
              required
              defaultValue={dimensions[key]}
              aria-invalid={
                !(values[key] > 0) ||
                (key === "coats" && !Number.isInteger(values[key]))
              }
              onChange={(event) =>
                setValues({ ...values, [key]: event.target.valueAsNumber })
              }
            />
          </label>
        ))}
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        {result ? (
          <dl className="ledger">
            <div>
              <dt>Perimeter</dt>
              <dd>{result.perimeter.toLocaleString("en-US")} ft</dd>
            </div>
            <div>
              <dt>Wall area</dt>
              <dd>{result.walls.toLocaleString("en-US")} ft²</dd>
            </div>
            <div>
              <dt>Ceiling area</dt>
              <dd>{result.ceiling.toLocaleString("en-US")} ft²</dd>
            </div>
            <div>
              <dt>Wall paint</dt>
              <dd>{paint(result.wallPaint)}</dd>
            </div>
            <div>
              <dt>Ceiling paint</dt>
              <dd>{paint(result.ceilingPaint)}</dd>
            </div>
          </dl>
        ) : (
          <p>Enter a positive number in every field and use whole coats.</p>
        )}
      </div>
      <p>
        Doors and windows stay in the wall area. Each paint rounds up to whole
        gallons.
      </p>
      <button
        type="button"
        onClick={() => {
          reset(revision + 1);
          setValues(dimensions);
        }}
      >
        Restore example
      </button>
    </section>
  );
}
