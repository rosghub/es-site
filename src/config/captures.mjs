// Reviewed EstimateSync app captures of the fictional Maple Street job.
// Each master is a crop of an app screenshot, with a 288w copy beside it
// in public/captures. The room-default captures replace private shop
// production rates with published slow-end figures. Slots without an
// entry here keep their Capture text description until a reviewed capture
// exists. Mark `card` when the crop is exactly one of the app's own
// rounded cards. Entries starting with "demo-" show a demo account instead of
// Maple Street. Their uncropped originals are in recordings/.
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
  demoCeilingItem: shot(
    "demo-ceiling-item",
    540,
    862,
    "EstimateSync Ceiling paint item in the Foyer, priced with Area per hour. It has 2 coats, a production rate of 100 square feet per hour and 200 square feet of ceiling. The time is 4 hours and the total is $326.",
  ),
  demoSpindlesItem: shot(
    "demo-spindles-item",
    540,
    904,
    "EstimateSync Spindles paint item in the Foyer, priced with Quantity per hour. It has 2 coats, a quantity of 10 and a production rate of 50 per hour. A Catalog button sits at the top.",
  ),
  demoDoorBothSides: shot(
    "demo-door-both-sides",
    540,
    847,
    "EstimateSync Door and Frame paint item, priced with Time per coat at 45 minutes. Both Sides is on and labeled 2x the item. The time is 18 hours and paint coverage is 1.0 gallon.",
  ),
  demoPrepFlatRate: shot(
    "demo-prep-flat-rate",
    540,
    982,
    "EstimateSync flat-rate repair item named Setup, prep and clean up, with 2 hours, $20 in materials and a $160 total.",
  ),
  demoRoomDefaults: shot(
    "demo-room-defaults",
    540,
    1080,
    "EstimateSync Room Defaults with 2 hours of setup. Ceiling and trim are set to 1 coat and walls to 2. Modify existing rooms is checked for both setup time and paint coats.",
  ),
  demoRepairItemTypes: shot(
    "demo-repair-item-types",
    540,
    805,
    "EstimateSync Add Repair Item menu, open to Item Types. It lists Area per Hour, Length per Hour, Time per Coat, Quantity per Hour and Flat Rate.",
  ),
  demoBathroomEstimate: shot(
    "demo-bathroom-estimate",
    498,
    479,
    "Bathroom section of an EstimateSync estimate preview at $730.40. Painting covers the ceiling, walls, baseboards, window frames, door and frame, and closet, with a photo of the room below.",
    true,
  ),
  demoProjectNotes: shot(
    "demo-project-notes",
    498,
    222,
    "EstimateSync Project Notes card, labeled Shown on the invoice, with two notes. One begins, Standard prep includes light sanding.",
    true,
  ),
  demoSentVersion: shot(
    "demo-sent-version",
    498,
    282,
    "EstimateSync card for Version 1 of a sent estimate, marked Current, with a $5,972 total and Revise and Sold buttons.",
    true,
  ),
  demoRoomListWarning: shot(
    "demo-room-list-warning",
    1080,
    2280,
    "EstimateSync Rooms list. Bedroom shows 2.7 days and $1,812. Bathroom shows a warning triangle, 0.7 days and $445.",
  ),
  demoMissingWidth: shot(
    "demo-missing-width",
    1080,
    2280,
    "EstimateSync Bathroom editor. Length is 8 ft, Width is 0 ft and Height is 8 ft. The Ceiling line under Painting shows a warning.",
  ),
  demoCeilingWarning: shot(
    "demo-ceiling-warning",
    1080,
    2280,
    "EstimateSync Bathroom summary reading 8 by 0 by 8 feet. Ceiling is 0 ft² and Walls are 128 ft². The Ceiling line shows a warning.",
  ),
  demoRepairItemEditor: shot(
    "demo-repair-item-editor",
    1080,
    2280,
    "EstimateSync Bedroom repair editor for Setup, prep and clean up. The item is a flat rate, Included, with 2 hours and $20 in materials.",
  ),
};
