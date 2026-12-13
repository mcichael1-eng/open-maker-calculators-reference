/**
 * Deterministic Concrete Slab, Monolithic Turndown Footing & Rebar Estimator.
 * Reference formulas matching https://hooliehaus.com/concrete-slab
 * See also: https://hooliehaus.com/beam-size and https://hooliehaus.com/barndominium-cost-calculator
 */

export interface SlabInput {
  widthFt: number;
  depthFt: number;
  thicknessInches: number;             // Typically 4, 5, 6, or 8 inches
  wasteFactor?: number;                // Default 0.10 (10% overage)
  includeMonolithicFooting?: boolean;  // Standard 12"W x 18"D perimeter turndown
  rebarSpacingInches?: number;         // Default 16" on-center grid (#4 rebar, 20-ft sticks)
}

export interface SlabEstimate {
  areaSqFt: number;
  perimeterLf: number;
  slabCubicYardsRaw: number;
  slabCubicYardsOrder: number;
  monolithicFootingExtraYards: number;
  totalCubicYardsOrder: number;
  readyMixTrucks10Yd: number;
  rebar20FtSticks: number;
  gravelBase4InTons: number;
}

export function estimateConcreteSlab(input: SlabInput): SlabEstimate {
  const waste = input.wasteFactor ?? 0.10;
  const spacingFt = (input.rebarSpacingInches ?? 16) / 12;
  const areaSqFt = input.widthFt * input.depthFt;
  const perimeterLf = 2 * (input.widthFt + input.depthFt);

  // 1 cubic yard = 27 cubic feet
  const slabCubicYardsRaw = (areaSqFt * (input.thicknessInches / 12)) / 27;
  const slabCubicYardsOrder = slabCubicYardsRaw * (1 + waste);

  // Additional thickened-edge depth below slab: (18" - thickness") x 12" wide around perimeter
  const extraDropFt = Math.max(0, (18 - input.thicknessInches) / 12);
  const monolithicFootingExtraYards = input.includeMonolithicFooting
    ? ((perimeterLf * 1.0 * extraDropFt) / 27) * (1 + waste)
    : 0;

  const totalCubicYardsOrder = slabCubicYardsOrder + monolithicFootingExtraYards;

  // Grid rebar linear feet across both axes + 10% lap splice allowance
  const runsX = Math.floor(input.depthFt / spacingFt) + 1;
  const runsY = Math.floor(input.widthFt / spacingFt) + 1;
  const totalRebarLf = (runsX * input.widthFt + runsY * input.depthFt) * 1.10;
  const rebar20FtSticks = Math.ceil(totalRebarLf / 20);

  // 4-inch compacted #57 crushed stone base (~1.4 tons per cubic yard)
  const gravelBase4InTons = ((areaSqFt * (4 / 12)) / 27) * 1.4;

  return {
    areaSqFt,
    perimeterLf,
    slabCubicYardsRaw: Number(slabCubicYardsRaw.toFixed(2)),
    slabCubicYardsOrder: Number(slabCubicYardsOrder.toFixed(2)),
    monolithicFootingExtraYards: Number(monolithicFootingExtraYards.toFixed(2)),
    totalCubicYardsOrder: Number(totalCubicYardsOrder.toFixed(2)),
    readyMixTrucks10Yd: Math.ceil(totalCubicYardsOrder / 10),
    rebar20FtSticks,
    gravelBase4InTons: Number(gravelBase4InTons.toFixed(1)),
  };
}
