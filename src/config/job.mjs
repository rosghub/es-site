export const dimensions = {
  length: 23,
  width: 10,
  height: 9,
  coats: 2,
  spread: 350,
};

export function measure({ length, width, height, coats, spread }) {
  if (
    ![length, width, height, coats, spread].every(
      (n) => Number.isFinite(n) && n > 0,
    ) ||
    !Number.isInteger(coats)
  )
    return null;
  const perimeter = 2 * (length + width);
  const walls = perimeter * height;
  const ceiling = length * width;
  const cans = (area) => {
    const gallons = (area * coats) / spread;
    return Math.max(1, Math.ceil(gallons - Number.EPSILON * gallons * 2));
  };
  const result = {
    perimeter,
    walls,
    ceiling,
    wallPaint: cans(walls),
    ceilingPaint: cans(ceiling),
  };
  return Object.values(result).every((n) => Number.isFinite(n) && n > 0)
    ? result
    : null;
}

export const rooms = [
  {
    name: "Living room",
    scope: "Fill nail holes, paint walls, ceiling and baseboards",
    hours: 12,
    materials: 300,
  },
  {
    name: "Dining room",
    scope: "Walls, crown and trim",
    hours: 8,
    materials: 160,
  },
  {
    name: "Primary bedroom",
    scope: "Walls, ceiling, doors and closet",
    hours: 14,
    materials: 240,
  },
  {
    name: "Hallway",
    scope: "Small drywall patch, walls and trim",
    hours: 6,
    materials: 100,
  },
];
const rate = 40;
const hours = rooms.reduce((sum, r) => sum + r.hours, 0);
const labor = hours * rate;
const materials = rooms.reduce((sum, r) => sum + r.materials, 0);
const cost = labor + materials;
const markup = 25;
const profit = (cost * markup) / 100;
const price = cost + profit;
const deposit = 750;
export const job = {
  name: "Maple Street Interior Repaint",
  contractor: "Alder Painting",
  customer: "Alex Rivera",
  excluded: "Dining room ceiling",
  rate,
  hours,
  labor,
  materials,
  cost,
  markup,
  profit,
  price,
  margin: (100 * profit) / price,
  deposit,
  balance: price - deposit,
  living: measure(dimensions),
};
export const money = (value) => "$" + value.toLocaleString("en-US");
