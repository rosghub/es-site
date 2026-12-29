// Reviewed EstimateSync app captures of the fictional Maple Street job.
// Each master is a crop of an app screenshot, with a 288w copy beside it
// in public/captures. The room-default captures replace private shop
// production rates with published slow-end figures. Slots without an
// entry here keep their Capture text description until a reviewed capture
// exists. Mark `card` when the crop is exactly one of the app's own
// rounded cards.
const shot = (name, width, height, alt, card = false) => ({
  src: "/captures/" + name + ".png",
  small: "/captures/" + name + "_288w.png",
  width,
  height,
  alt,
  card,
});

export const captures = {
  roomSetup: shot(
    "maple-room-setup",
    1080,
    1596,
    "Living Room dimensions are 23 by 10 feet with a 9-foot ceiling. Setup is 2 hours ($150). The room has two standard windows, no closets and one interior door. Baseboards are selected.",
  ),
  livingRoomRepair: shot(
    "maple-living-room-repair",
    1080,
    940,
    "Living Room in EstimateSync, 23 by 10 by 9 feet. Below 2 hours of setup, Fill nail holes adds 1 hour of labor and $3 in materials for a $43 repair.",
  ),
  livingRoom: shot(
    "maple-living-room-editor",
    1080,
    1490,
    "EstimateSync room editor for the living room: 23 by 10 by 9 feet, 230 ft² of ceiling and 594 ft² of walls. Setup takes 2 hours and a separate Fill nail holes repair takes 1 hour, above ceiling, wall and baseboard paint at 2 coats each.",
  ),
  wallItem: shot(
    "maple-wall-item",
    1080,
    1580,
    "EstimateSync wall paint item for the living room with 2 coats selected, a production rate of 198 ft² per hour and 594 ft² of wall. The item time reads 6 hours.",
  ),
  wallRates: shot(
    "maple-walls-item-rates",
    1080,
    1700,
    "EstimateSync wall paint item at 6 hours: 2 coats, 198 ft² per hour, 594 ft² of wall, 350 ft² per gallon and 4 gallons of paint.",
  ),
  checkReceipt: shot(
    "maple-check-receipt",
    998,
    764,
    "EstimateSync invoice summary: a $3,000.00 total, a $750.00 deposit recorded as paid and a $2,250.00 balance due.",
    true,
  ),
  missingHeight: shot(
    "maple-missing-height",
    1080,
    1600,
    "EstimateSync living room setup reading 23 by 10 by 0 feet. The Height field shows 0 ft with an amber underline. Below it are 2 hours of setup, Quick Add counts for windows, closets and doors, baseboard, chair rail and crown molding options, and a Done button.",
  ),
  heightField: shot(
    "maple-height-field",
    1080,
    604,
    "EstimateSync living room dimensions reading 23 by 10 by 0 feet. Length is 23 ft and width is 10 ft. The Height field shows 0 ft with an amber underline.",
  ),
  measuredRoom: shot(
    "maple-measured-room",
    1080,
    1060,
    "EstimateSync living room after entering the height: 23 by 10 by 9 feet, 230 ft² of ceiling and 594 ft² of walls, with ceiling paint at 1 coat and wall paint at 2 coats.",
  ),
  pricingSummary: shot(
    "maple-pricing-summary",
    1080,
    1410,
    "EstimateSync pricing screen for the four-room job: $2,191 labor, $809 materials and a $3,000 final price, with $438 gross profit, a 14.6% margin and a 25% labor markup on a $44 base rate.",
  ),
  customerProposal: shot(
    "maple-customer-proposal",
    1080,
    2140,
    "Customer proposal in a phone browser. The dining room lists Flat White Ceiling Paint as not included. The bedroom and hallway follow, then a $3,000.00 total with Download PDF and Confirm Proposal buttons.",
  ),
  crewWorkOrder: shot(
    "maple-crew-work-order",
    1080,
    2180,
    "EstimateSync work order without prices. Paint totals 2 gallons of ceiling, 15.8 of walls and 0.1 of trim. The living room lists Fill nail holes, fill and sand before the first coat, then ceiling, wall and trim paint at 2 coats. The dining room follows.",
  ),
  roomProperties: shot(
    "maple-defaults-room-properties",
    600,
    1232,
    "EstimateSync Room Defaults Properties screen. Setup time is 2 hours. Ceiling, walls and trim are each set to 2 coats, with Org Default and Modify existing rooms shown.",
  ),
  defaultItems: shot(
    "maple-defaults-default-items",
    600,
    1232,
    "EstimateSync Room Defaults Default Items list for an interior room. Window Frames show 20 minutes per coat and 25 square feet per gallon. Door and Frame show 45 minutes per coat and 25 square feet per gallon. Ceiling shows 150 square feet per hour and 350 square feet per gallon. Walls show 175 square feet per hour and 400 square feet per gallon.",
  ),
  ceilingItem: shot(
    "maple-defaults-ceiling-item",
    600,
    1090,
    "EstimateSync Edit Default Item screen for Ceiling. Production rate is 150 square feet per hour. Spread rate is 350 square feet per gallon. Round gallons is off. Paint rate is 40.",
  ),
};
