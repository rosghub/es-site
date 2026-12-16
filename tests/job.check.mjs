import test from "node:test";
import assert from "node:assert/strict";
import { job, rooms, dimensions, measure } from "../src/config/job.mjs";

test("Maple Street financial and room assumptions", () => {
  assert.deepEqual(
    rooms.map((r) => [r.name, r.hours, r.materials]),
    [
      ["Living room", 12, 300],
      ["Dining room", 8, 160],
      ["Primary bedroom", 14, 240],
      ["Hallway", 6, 100],
    ],
  );
  assert.equal(job.excluded, "Dining room ceiling");
  assert.doesNotMatch(rooms[1].scope, /ceiling/i);
  assert.deepEqual(
    [
      job.hours,
      job.rate,
      job.labor,
      job.materials,
      job.cost,
      job.markup,
      job.profit,
      job.margin,
      job.price,
      job.deposit,
      job.balance,
    ],
    [40, 40, 1600, 800, 2400, 25, 600, 20, 3000, 750, 2250],
  );
  assert.deepEqual(job.living, {
    perimeter: 66,
    walls: 594,
    ceiling: 230,
    wallPaint: 4,
    ceilingPaint: 2,
  });
});
test("whole gallons and invalid inputs", () => {
  assert.equal(measure({ ...dimensions, spread: 297 }).wallPaint, 4);
  assert.equal(measure({ ...dimensions, spread: 230 }).ceilingPaint, 2);
  for (const key of Object.keys(dimensions))
    for (const invalid of ["", 0, -1, NaN, Infinity])
      assert.equal(measure({ ...dimensions, [key]: invalid }), null);
  assert.equal(measure({ ...dimensions, coats: 1.5 }), null);
});
