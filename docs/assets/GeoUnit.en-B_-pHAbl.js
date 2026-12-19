import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/GeoUnit - Measurement Units`}),`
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
`]}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Returns the standard locale code (e.g., `,c.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`general-formatting`,children:`General Formatting`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format(value: NumberOrString, unit: string, options?: Intl.NumberFormatOptions): string`}),` — Converts and formats the value for the specified unit (`,c.jsx(n.code,{children:`'millimeter'`}),`, `,c.jsx(n.code,{children:`'centimeter'`}),`, `,c.jsx(n.code,{children:`'meter'`}),`, `,c.jsx(n.code,{children:`'kilometer'`}),`, `,c.jsx(n.code,{children:`'square-meter'`}),`, `,c.jsx(n.code,{children:`'hectare'`}),`, `,c.jsx(n.code,{children:`'gram'`}),`, `,c.jsx(n.code,{children:`'kilogram'`}),`, `,c.jsx(n.code,{children:`'tonne'`}),`, `,c.jsx(n.code,{children:`'milliliter'`}),`, `,c.jsx(n.code,{children:`'liter'`}),`, `,c.jsx(n.code,{children:`'celsius'`}),`, `,c.jsx(n.code,{children:`'kilometer-per-hour'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`GeoUnit`}),` selects the output unit and style. Options such as `,c.jsx(n.code,{children:`maximumFractionDigits`}),` affect display. When a regional setting requests an unavailable conversion, the result keeps the source value and unit. For `,c.jsx(n.code,{children:`square-meter`}),`, `,c.jsx(n.code,{children:`square-foot`}),`, `,c.jsx(n.code,{children:`tonne`}),`, and `,c.jsx(n.code,{children:`ton`}),`, the number follows the selected locale and the unit uses a short label. The labels are `,c.jsx(n.code,{children:`m²`}),`, `,c.jsx(n.code,{children:`sq ft`}),`, `,c.jsx(n.code,{children:`t`}),`, and `,c.jsx(n.code,{children:`tn`}),`, respectively.`]}),`
`,c.jsx(n.h3,{id:`unit-specific-methods`,children:`Unit-Specific Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`celsius(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Degrees Celsius (converted to Fahrenheit for the US).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`centimeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Centimeters (to inches).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gram(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Grams (to ounces).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hectare(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Hectares (to acres).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilogram(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Kilograms (to pounds).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilometer(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Kilometers (to miles).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilometerPerHour(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Kilometers per hour (to miles per hour).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`liter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Liters (to gallons).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Meters (to feet).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`milliliter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Milliliters (to fluid ounces).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`millimeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Millimeters (to inches).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`squareMeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Square meters (to square feet).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tonne(value: NumberOrString, options?: Intl.NumberFormatOptions): string`}),` — Tonnes (to short tons).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const ruUnit = GeoUnit.getInstance('ru-RU')
const usUnit = GeoUnit.getInstance('en-US')

console.log(ruUnit.meter(100))   // "100 м"
console.log(usUnit.meter(100))   // "328.084 ft"

console.log(ruUnit.celsius(0))   // "0 °C"
console.log(usUnit.celsius(0))   // "32°F"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};