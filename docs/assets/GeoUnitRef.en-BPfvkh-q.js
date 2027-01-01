import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/GeoUnitRef`}),`
`,c.jsx(t.h1,{id:`geounitref-class`,children:`GeoUnitRef Class`}),`
`,c.jsxs(t.p,{children:[`Reactive wrapper for `,c.jsx(t.code,{children:`GeoUnit`}),` that formats metric source values using regional units. Locale and numeric refs update saved computed results without recreating the wrapper.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Regional conversion`}),` — source units convert according to country settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive inputs`}),` — values, locale and the general `,c.jsx(t.code,{children:`format()`}),` unit can be refs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Formatting options`}),` — accepts `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Without an explicit locale, follows `,c.jsx(t.code,{children:`GeoRef.getLocation()`}),`. Explicit locale refs replace that fallback. Numeric strings are accepted. `,c.jsx(t.code,{children:`format()`}),` uses identifiers such as `,c.jsx(t.code,{children:`square-meter`}),` and `,c.jsx(t.code,{children:`kilometer-per-hour`}),`; unknown identifiers return the input as text. Options are ordinary objects rather than ref parameters.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GeoUnitRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('vi-VN')
const value = /*#__PURE__*/ ref(0)
const units = /*#__PURE__*/ new GeoUnitRef(locale)
const temperature = /*#__PURE__*/ units.celsius(value)
locale.value = 'en-US'
const generic = /*#__PURE__*/ units.format(value, ref('celsius'))
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`location`,children:`Location`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): ComputedRef<string>`}),` — Returns the resolved standard locale as a computed ref.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`general-conversion`,children:`General conversion`}),`
`,c.jsx(t.h4,{id:`format`,children:c.jsx(t.code,{children:`format`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`format( value: RefOrNormal<NumberOrString>, unit: RefOrNormal<string>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(t.p,{children:[`Selects the metric source unit reactively and delegates conversion and formatting to `,c.jsx(t.code,{children:`GeoUnit`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit: RefOrNormal<string>`}),` — Unit identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — Configuration options.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ units.format(value, ref('meter'), { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(t.h3,{id:`unit-shortcuts`,children:`Unit shortcuts`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`millimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats millimeters; converts to `,c.jsx(t.code,{children:`inch`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`centimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats centimeters; converts to `,c.jsx(t.code,{children:`inch`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`meter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats meters; converts to `,c.jsx(t.code,{children:`foot`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilometer( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats kilometers; converts to `,c.jsx(t.code,{children:`mile`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`squareMeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats square meters; converts to `,c.jsx(t.code,{children:`square-foot`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`hectare( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats hectares; converts to `,c.jsx(t.code,{children:`acre`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`gram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats grams; converts to `,c.jsx(t.code,{children:`ounce`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilogram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats kilograms; converts to `,c.jsx(t.code,{children:`pound`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`tonne( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats tonnes; converts to `,c.jsx(t.code,{children:`ton`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`milliliter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats milliliters; converts to `,c.jsx(t.code,{children:`fluid-ounce`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`liter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats liters; converts to `,c.jsx(t.code,{children:`gallon`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`celsius( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats degrees Celsius; converts to `,c.jsx(t.code,{children:`fahrenheit`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilometerPerHour( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats kilometers per hour; converts to `,c.jsx(t.code,{children:`mile-per-hour`}),` where regional settings require it.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};