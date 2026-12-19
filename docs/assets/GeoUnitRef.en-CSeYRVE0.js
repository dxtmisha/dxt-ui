import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/GeoUnitRef`}),`
`,c.jsx(n.h1,{id:`geounitref-class`,children:`GeoUnitRef Class`}),`
`,c.jsxs(n.p,{children:[`Reactive wrapper for `,c.jsx(n.code,{children:`GeoUnit`}),` that formats metric source values using regional units. Locale and numeric refs update saved computed results without recreating the wrapper.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Regional conversion`}),` — source units convert according to country settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive inputs`}),` — values, locale and the general `,c.jsx(n.code,{children:`format()`}),` unit can be refs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Formatting options`}),` — accepts `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Without an explicit locale, follows `,c.jsx(n.code,{children:`GeoRef.getLocation()`}),`. Explicit locale refs replace that fallback. Numeric strings are accepted. `,c.jsx(n.code,{children:`format()`}),` uses identifiers such as `,c.jsx(n.code,{children:`square-meter`}),` and `,c.jsx(n.code,{children:`kilometer-per-hour`}),`; unknown identifiers return the input as text. Options are ordinary objects rather than ref parameters.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoUnitRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('vi-VN')
const value = /*#__PURE__*/ ref(0)
const units = /*#__PURE__*/ new GeoUnitRef(locale)
const temperature = /*#__PURE__*/ units.celsius(value)
locale.value = 'en-US'
const generic = /*#__PURE__*/ units.format(value, ref('celsius'))
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`location`,children:`Location`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): ComputedRef<string>`}),` — Returns the resolved standard locale as a computed ref.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`general-conversion`,children:`General conversion`}),`
`,c.jsx(n.h4,{id:`format`,children:c.jsx(n.code,{children:`format`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`format( value: RefOrNormal<NumberOrString>, unit: RefOrNormal<string>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Selects the metric source unit reactively and delegates conversion and formatting to `,c.jsx(n.code,{children:`GeoUnit`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: RefOrNormal<string>`}),` — Unit identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Configuration options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ units.format(value, ref('meter'), { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(n.h3,{id:`unit-shortcuts`,children:`Unit shortcuts`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`millimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats millimeters; converts to `,c.jsx(n.code,{children:`inch`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`centimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats centimeters; converts to `,c.jsx(n.code,{children:`inch`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`meter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats meters; converts to `,c.jsx(n.code,{children:`foot`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilometer( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats kilometers; converts to `,c.jsx(n.code,{children:`mile`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`squareMeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats square meters; converts to `,c.jsx(n.code,{children:`square-foot`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`hectare( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats hectares; converts to `,c.jsx(n.code,{children:`acre`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`gram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats grams; converts to `,c.jsx(n.code,{children:`ounce`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilogram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats kilograms; converts to `,c.jsx(n.code,{children:`pound`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`tonne( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats tonnes; converts to `,c.jsx(n.code,{children:`ton`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`milliliter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats milliliters; converts to `,c.jsx(n.code,{children:`fluid-ounce`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`liter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats liters; converts to `,c.jsx(n.code,{children:`gallon`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`celsius( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats degrees Celsius; converts to `,c.jsx(n.code,{children:`fahrenheit`}),` where regional settings require it.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilometerPerHour( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Formats kilometers per hour; converts to `,c.jsx(n.code,{children:`mile-per-hour`}),` where regional settings require it.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};