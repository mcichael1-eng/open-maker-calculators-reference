# Open Maker & Field Calculators Reference

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Clean, machine-readable MIT datasets and zero-dependency TypeScript calculation helpers extracted from four independent browser-based reference apps:

| Module | Contents | Live Interactive Tools |
|---|---|---|
| [`datasets/crochet-us-uk-stitch-map.json`](datasets/crochet-us-uk-stitch-map.json) | Craft Yarn Council (CYC) US↔UK stitch map (single-pass safe) & yarn weights 0–7 | [SoftSkein US↔UK Converter](https://softskein.com/tools/us-to-uk-converter/) · [Yarn Yardage Calculator](https://softskein.com/tools/yarn-yardage-calculator/) |
| [`datasets/rv-appliance-error-codes.json`](datasets/rv-appliance-error-codes.json) | Structured RV appliance fault codes (Dometic, Norcold, Furrion, GE, Lippert) with severity tiers | [Drookoda RV Error Code Directory](https://drookoda.com/codes/) · [The Camper Almanac](https://drookoda.com/) |
| [`src/concrete-slab-formulas.ts`](src/concrete-slab-formulas.ts) | Concrete slab cubic-yard volume, 12"×18" monolithic turndown footing, #4 rebar 16" OC & crushed stone tonnage | [HoolieHaus Concrete Slab Calculator](https://hooliehaus.com/concrete-slab) · [Beam Size](https://hooliehaus.com/beam-size) · [Barndominium Cost](https://hooliehaus.com/barndominium-cost-calculator) |
| [`src/commercial-labor-burden-formulas.ts`](src/commercial-labor-burden-formulas.ts) | Fully burdened commercial crew hourly cost (FICA, FUTA/SUTA, WC, GL, unbilled time) & markup-vs-margin pricing | [TradeBidHaus Labor Burden Calculator](https://tradebidhaus.com/tools/contractor-employee-labor-burden-calculator) · [Commercial Cleaning Bid](https://tradebidhaus.com/tools/commercial-cleaning-bid-calculator) · [Markup vs. Margin](https://tradebidhaus.com/tools/contractor-markup-vs-margin-quote-calculator) |

## Quick Examples

### Concrete Slab Estimate (30×40 Shop Pad, 6" Thick + Monolithic Footing)

```ts
import { estimateConcreteSlab } from "./src/concrete-slab-formulas";

console.log(estimateConcreteSlab({
  widthFt: 30,
  depthFt: 40,
  thicknessInches: 6,
  includeMonolithicFooting: true,
}));
```

### Commercial Contractor Burdened Hourly Cost & 35% Gross Margin Bid

```ts
import { calculateLaborBurden, priceFromTargetMargin } from "./src/commercial-labor-burden-formulas";

const crew = calculateLaborBurden({ baseHourlyWage: 24, workersCompRate: 0.065, annualBenefitsCost: 4200 });
const quote = priceFromTargetMargin(crew.fullyBurdenedHourlyCost * 40, 0.35);
console.log({ crew, quote });
```

## License

MIT
