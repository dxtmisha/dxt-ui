import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoUnit - Measurement Units`}),`
`,c.jsx(t.h1,{id:`geounit-class`,children:`GeoUnit Class`}),`
`,c.jsxs(t.p,{children:[`A class for localized unit formatting and automatic conversion between metric and non-metric systems. Automatically converts metric units (such as gram, meter, Celsius) to local equivalents (ounce, foot, Fahrenheit) for non-metric regions (US, Myanmar, Liberia) and formats them via `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Conversion`}),` — Transparent conversion of length, area, weight, volume, temperature, and speed according to country settings in `,c.jsx(t.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Localized Formatting`}),` — Integrated with `,c.jsx(t.code,{children:`GeoIntl.unit()`}),` and supports standard `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instance Caching`}),` — Multiton pattern (`,c.jsx(t.code,{children:`GeoUnit.getInstance()`}),`) that reuses instances by standard locale code.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoUnit } from '@dxtmisha/functional-basic'

// Get cached instance for the current locale
const unit = GeoUnit.getInstance()

// For a specific locale
const usUnit = new GeoUnit('en-US')
const ruUnit = new GeoUnit('ru-RU')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoUnit.getInstance(code?: string): GeoUnit`}),` — Returns a cached `,c.jsx(t.code,{children:`GeoUnit`}),` instance for the specified locale.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoUnit.setMaxItems(max?: number): void`}),` — Sets the maximum number of cached instances (default: `,c.jsx(t.code,{children:`32`}),`) and clears the cache if the limit is exceeded.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Returns the standard locale code (e.g., `,c.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTargetUnit(sourceUnit: string): string`}),` — Returns the target unit identifier for the current locale (e.g., `,c.jsx(t.code,{children:`'kilometer'`}),` → `,c.jsx(t.code,{children:`'mile'`}),` for `,c.jsx(t.code,{children:`en-US`}),`, `,c.jsx(t.code,{children:`'kilometer'`}),` for `,c.jsx(t.code,{children:`ru-RU`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`general-formatting--conversion`,children:`General Formatting & Conversion`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format(value: NumberOrString, unit: string, options?: Intl.NumberFormatOptions): string`}),` — Converts and formats the value for the specified unit (`,c.jsx(t.code,{children:`'millimeter'`}),`, `,c.jsx(t.code,{children:`'centimeter'`}),`, `,c.jsx(t.code,{children:`'meter'`}),`, `,c.jsx(t.code,{children:`'kilometer'`}),`, `,c.jsx(t.code,{children:`'square-meter'`}),`, `,c.jsx(t.code,{children:`'hectare'`}),`, `,c.jsx(t.code,{children:`'gram'`}),`, `,c.jsx(t.code,{children:`'kilogram'`}),`, `,c.jsx(t.code,{children:`'tonne'`}),`, `,c.jsx(t.code,{children:`'milliliter'`}),`, `,c.jsx(t.code,{children:`'liter'`}),`, `,c.jsx(t.code,{children:`'celsius'`}),`, `,c.jsx(t.code,{children:`'kilometer-per-hour'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toNumber(value: NumberOrString, unit: string): number`}),` — Converts the value for the specified unit according to the locale and returns the raw `,c.jsx(t.code,{children:`number`}),` without formatting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit(unit: string, options?: Intl.NumberFormatOptions, value?: NumberOrString): string`}),` — Returns only the localized unit symbol or label for the specified metric unit (optionally using `,c.jsx(t.code,{children:`value`}),` for plural-aware forms).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`GeoUnit`}),` selects the output unit and style. Options such as `,c.jsx(t.code,{children:`maximumFractionDigits`}),` affect display. When a regional setting requests an unavailable conversion, the result keeps the source value and unit. For `,c.jsx(t.code,{children:`square-meter`}),`, `,c.jsx(t.code,{children:`square-foot`}),`, `,c.jsx(t.code,{children:`tonne`}),`, and `,c.jsx(t.code,{children:`ton`}),`, the number follows the selected locale and the unit uses a short label. The labels are `,c.jsx(t.code,{children:`m²`}),`, `,c.jsx(t.code,{children:`sq ft`}),`, `,c.jsx(t.code,{children:`t`}),`, and `,c.jsx(t.code,{children:`tn`}),`, respectively.`]}),`
`,c.jsx(t.h3,{id:`unit-specific-methods`,children:`Unit-Specific Methods`}),`
`,c.jsxs(t.p,{children:[`Each unit provides a formatted string method and a `,c.jsx(t.code,{children:`*Number(value: NumberOrString): number`}),` counterpart returning the converted raw number:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`celsius`}),` / `,c.jsx(t.code,{children:`celsiusNumber`}),` — Degrees Celsius (converted to Fahrenheit for the US).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`centimeter`}),` / `,c.jsx(t.code,{children:`centimeterNumber`}),` — Centimeters (to inches).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gram`}),` / `,c.jsx(t.code,{children:`gramNumber`}),` — Grams (to ounces).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hectare`}),` / `,c.jsx(t.code,{children:`hectareNumber`}),` — Hectares (to acres).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilogram`}),` / `,c.jsx(t.code,{children:`kilogramNumber`}),` — Kilograms (to pounds).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilometer`}),` / `,c.jsx(t.code,{children:`kilometerNumber`}),` — Kilometers (to miles).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilometerPerHour`}),` / `,c.jsx(t.code,{children:`kilometerPerHourNumber`}),` — Kilometers per hour (to miles per hour).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`liter`}),` / `,c.jsx(t.code,{children:`literNumber`}),` — Liters (to gallons).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meter`}),` / `,c.jsx(t.code,{children:`meterNumber`}),` — Meters (to feet).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`milliliter`}),` / `,c.jsx(t.code,{children:`milliliterNumber`}),` — Milliliters (to fluid ounces).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`millimeter`}),` / `,c.jsx(t.code,{children:`millimeterNumber`}),` — Millimeters (to inches).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`squareMeter`}),` / `,c.jsx(t.code,{children:`squareMeterNumber`}),` — Square meters (to square feet).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tonne`}),` / `,c.jsx(t.code,{children:`tonneNumber`}),` — Tonnes (to short tons).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const ruUnit = GeoUnit.getInstance('ru-RU')
const usUnit = GeoUnit.getInstance('en-US')

console.log(ruUnit.meter(100))   // "100 м"
console.log(usUnit.meter(100))   // "328.084 ft"

console.log(ruUnit.celsius(0))   // "0 °C"
console.log(usUnit.celsius(0))   // "32°F"

console.log(usUnit.toNumber(10, 'kilometer')) // 6.21371192
console.log(usUnit.getTargetUnit('kilometer')) // "mile"
console.log(usUnit.unit('kilometer'))         // "mi"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};