import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoUnit - Measurement Units`}),`
`,c.jsx(n.h1,{id:`geounit-class`,children:`GeoUnit Class`}),`
`,c.jsxs(n.p,{children:[`A class for localized unit formatting and automatic conversion between metric and non-metric systems. Automatically converts metric units (such as gram, meter, Celsius) to local equivalents (ounce, foot, Fahrenheit) for non-metric regions (US, Myanmar, Liberia) and formats them via `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Conversion`}),` — Transparent conversion of length, area, weight, volume, temperature, and speed according to country settings in `,c.jsx(n.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Localized Formatting`}),` — Integrated with `,c.jsx(n.code,{children:`GeoIntl.unit()`}),` and supports standard `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instance Caching`}),` — Multiton pattern (`,c.jsx(n.code,{children:`GeoUnit.getInstance()`}),`) that reuses instances by standard locale code.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoUnit } from '@dxtmisha/functional-basic'

// Get cached instance for the current locale
const unit = GeoUnit.getInstance()

// For a specific locale
const usUnit = new GeoUnit('en-US')
const ruUnit = new GeoUnit('ru-RU')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`GeoUnit.getInstance(code?: string): GeoUnit`}),` — Returns a cached `,c.jsx(n.code,{children:`GeoUnit`}),` instance for the specified locale.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`GeoUnit.setMaxItems(max?: number): void`}),` — Sets the maximum number of cached instances (default: `,c.jsx(n.code,{children:`32`}),`) and clears the cache if the limit is exceeded.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Returns the standard locale code (e.g., `,c.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTargetUnit(sourceUnit: string): string`}),` — Returns the target unit identifier for the current locale (e.g., `,c.jsx(n.code,{children:`'kilometer'`}),` → `,c.jsx(n.code,{children:`'mile'`}),` for `,c.jsx(n.code,{children:`en-US`}),`, `,c.jsx(n.code,{children:`'kilometer'`}),` for `,c.jsx(n.code,{children:`ru-RU`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`general-formatting--conversion`,children:`General Formatting & Conversion`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format(value: NumberOrString, unit: string, options?: Intl.NumberFormatOptions): string`}),` — Converts and formats the value for the specified unit (`,c.jsx(n.code,{children:`'millimeter'`}),`, `,c.jsx(n.code,{children:`'centimeter'`}),`, `,c.jsx(n.code,{children:`'meter'`}),`, `,c.jsx(n.code,{children:`'kilometer'`}),`, `,c.jsx(n.code,{children:`'square-meter'`}),`, `,c.jsx(n.code,{children:`'hectare'`}),`, `,c.jsx(n.code,{children:`'gram'`}),`, `,c.jsx(n.code,{children:`'kilogram'`}),`, `,c.jsx(n.code,{children:`'tonne'`}),`, `,c.jsx(n.code,{children:`'milliliter'`}),`, `,c.jsx(n.code,{children:`'liter'`}),`, `,c.jsx(n.code,{children:`'celsius'`}),`, `,c.jsx(n.code,{children:`'kilometer-per-hour'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toNumber(value: NumberOrString, unit: string): number`}),` — Converts the value for the specified unit according to the locale and returns the raw `,c.jsx(n.code,{children:`number`}),` without formatting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit(unit: string, options?: Intl.NumberFormatOptions, value?: NumberOrString): string`}),` — Returns only the localized unit symbol or label for the specified metric unit (optionally using `,c.jsx(n.code,{children:`value`}),` for plural-aware forms).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`GeoUnit`}),` selects the output unit and style. Options such as `,c.jsx(n.code,{children:`maximumFractionDigits`}),` affect display. When a regional setting requests an unavailable conversion, the result keeps the source value and unit. For `,c.jsx(n.code,{children:`square-meter`}),`, `,c.jsx(n.code,{children:`square-foot`}),`, `,c.jsx(n.code,{children:`tonne`}),`, and `,c.jsx(n.code,{children:`ton`}),`, the number follows the selected locale and the unit uses a short label. The labels are `,c.jsx(n.code,{children:`m²`}),`, `,c.jsx(n.code,{children:`sq ft`}),`, `,c.jsx(n.code,{children:`t`}),`, and `,c.jsx(n.code,{children:`tn`}),`, respectively.`]}),`
`,c.jsx(n.h3,{id:`unit-specific-methods`,children:`Unit-Specific Methods`}),`
`,c.jsxs(n.p,{children:[`Each unit provides a formatted string method and a `,c.jsx(n.code,{children:`*Number(value: NumberOrString): number`}),` counterpart returning the converted raw number:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`celsius`}),` / `,c.jsx(n.code,{children:`celsiusNumber`}),` — Degrees Celsius (converted to Fahrenheit for the US).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`centimeter`}),` / `,c.jsx(n.code,{children:`centimeterNumber`}),` — Centimeters (to inches).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gram`}),` / `,c.jsx(n.code,{children:`gramNumber`}),` — Grams (to ounces).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hectare`}),` / `,c.jsx(n.code,{children:`hectareNumber`}),` — Hectares (to acres).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilogram`}),` / `,c.jsx(n.code,{children:`kilogramNumber`}),` — Kilograms (to pounds).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilometer`}),` / `,c.jsx(n.code,{children:`kilometerNumber`}),` — Kilometers (to miles).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilometerPerHour`}),` / `,c.jsx(n.code,{children:`kilometerPerHourNumber`}),` — Kilometers per hour (to miles per hour).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`liter`}),` / `,c.jsx(n.code,{children:`literNumber`}),` — Liters (to gallons).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meter`}),` / `,c.jsx(n.code,{children:`meterNumber`}),` — Meters (to feet).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`milliliter`}),` / `,c.jsx(n.code,{children:`milliliterNumber`}),` — Milliliters (to fluid ounces).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`millimeter`}),` / `,c.jsx(n.code,{children:`millimeterNumber`}),` — Millimeters (to inches).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`squareMeter`}),` / `,c.jsx(n.code,{children:`squareMeterNumber`}),` — Square meters (to square feet).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tonne`}),` / `,c.jsx(n.code,{children:`tonneNumber`}),` — Tonnes (to short tons).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const ruUnit = GeoUnit.getInstance('ru-RU')
const usUnit = GeoUnit.getInstance('en-US')

console.log(ruUnit.meter(100))   // "100 м"
console.log(usUnit.meter(100))   // "328.084 ft"

console.log(ruUnit.celsius(0))   // "0 °C"
console.log(usUnit.celsius(0))   // "32°F"

console.log(usUnit.toNumber(10, 'kilometer')) // 6.21371192
console.log(usUnit.getTargetUnit('kilometer')) // "mile"
console.log(usUnit.unit('kilometer'))         // "mi"
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};