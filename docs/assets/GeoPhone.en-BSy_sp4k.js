import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoPhone - Phone Masks`}),`
`,c.jsx(t.h1,{id:`geophone-class`,children:`GeoPhone Class`}),`
`,c.jsxs(t.p,{children:[`A specialized class for storing and processing international phone number masks. It provides a mechanism for identifying a country by a phone number string, formatting raw numbers into localized masks, and managing a complex map of phone codes based on a prefix tree. The class is closely integrated with `,c.jsx(t.code,{children:`Geo`}),` data, allowing for automatic mask determination based on the user's current locale or provided country codes.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Matching`}),` — Dynamically determines the appropriate country and mask pattern through recursive searching in a prefix tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prefix Tree Optimization`}),` — Uses a specialized `,c.jsx(t.code,{children:`map`}),` structure (Trie) for high-performance searching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Normalization`}),` — Automatically handles regional dialing variations such as leading zeros or national prefixes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardized Formatting`}),` — Converts raw numeric strings into readable formats.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.p,{children:`You can use the static methods of the class for rapid country identification by phone number or formatting.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoPhone } from '@dxtmisha/functional-basic'

// Identify country by phone number
const info = GeoPhone.getByPhone('79001234567')
console.log(info.item?.value) // 'RU'

// Full information and mask formatting
const fullInfo = GeoPhone.getByPhoneFull('+7 (900) 123-45-67')
console.log(fullInfo.format) // '+7-900-123-45-67'
console.log(GeoPhone.cleanPhone('+7 (900) 123-45-67')) // '79001234567'
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): GeoPhoneValue[]`}),` — Returns a complete, sorted, flat list of all registered international phone metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMap(): Record<string, GeoPhoneMap>`}),` — Returns the root node of the internal prefix tree used for searching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Clears the cached phone list and prefix map so they are rebuilt on the next access (useful after `,c.jsx(t.code,{children:`Geo.add()`}),` or in tests).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`selection--formatting`,children:`Selection & Formatting`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code: string): GeoPhoneValue | undefined`}),` — Retrieves phone metadata associated with a specific country code (including alternative country aliases).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCode(code: string): GeoPhoneMap | undefined`}),` — Returns complete mask information for a given country code, including all alternative subcode masks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCodes(code: string): string[]`}),` — Returns a list of distinct dial codes for a country, including alternative subcodes when present (e.g., `,c.jsx(t.code,{children:`['1-809', '1-829', '1-849']`}),` for `,c.jsx(t.code,{children:`DO`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByPhone(phone: string): GeoPhoneMapInfo`}),` — Analyzes a phone number string to extract information and the suitable mask.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByPhoneFull(phone: string, isPartial?: boolean): GeoPhoneMapInfoFull`}),` — Returns extended phone number information, including the cleaned digit string (`,c.jsx(t.code,{children:`full`}),`) and the formatted phone number (`,c.jsx(t.code,{children:`format`}),`). When `,c.jsx(t.code,{children:`isPartial`}),` is `,c.jsx(t.code,{children:`true`}),`, incomplete phone numbers are also formatted using the closest fitting mask.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanPhone(value: string): string`}),` — Removes all non-digit characters from a phone string.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`protected-auxiliary-methods-protected`,children:[`Protected Auxiliary Methods (`,c.jsx(t.code,{children:`protected`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toMask(phone: string, masks?: readonly string[], isRemoveZero?: boolean, isPartial?: boolean): string | undefined`}),` — Converts a raw numeric phone string into a formatted version according to the mask (supports partial formatting when `,c.jsx(t.code,{children:`isPartial`}),` is `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeZero(phone: string): string`}),` — Standardizes the internal representation of a number by removing leading zeros or adjusting regional prefixes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(t.h3,{id:`geophonevalue`,children:c.jsx(t.code,{children:`GeoPhoneValue`})}),`
`,c.jsx(t.p,{children:`Basic metadata structure for each country's phone configuration:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`phone: number`}),` — Phone country code (e.g., `,c.jsx(t.code,{children:`7`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`within?: string`}),` — Internal dialing rule code (used to select the special symbol in the mask).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`withinSkip?: boolean`}),` — Skips replacing `,c.jsx(t.code,{children:`*`}),` placeholders with the internal `,c.jsx(t.code,{children:`within`}),` symbol in country masks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask: string[]`}),` — Array of mask patterns assigned to the country.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Country identifier (ISO 3166).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geophonemap`,children:c.jsx(t.code,{children:`GeoPhoneMap`})}),`
`,c.jsx(t.p,{children:`A node in the internal prefix tree (Trie) used for searching:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: GeoPhoneValue[]`}),` — List of all items available in this branch of the tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`info: GeoPhoneValue | undefined`}),` — Phone metadata if the current node is a complete code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string | undefined`}),` — Country identifier for this node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask: string[]`}),` — Array of masks with substituted internal symbols (`,c.jsx(t.code,{children:`~`}),`, `,c.jsx(t.code,{children:`=`}),`, `,c.jsx(t.code,{children:`$`}),`, `,c.jsx(t.code,{children:`?`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maskFull: string[]`}),` — Full masks including the international code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`next: Record<string, GeoPhoneMap>`}),` — Pointers to the next digits in the search tree.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geophonemapinfo`,children:c.jsx(t.code,{children:`GeoPhoneMapInfo`})}),`
`,c.jsxs(t.p,{children:[`Result of the `,c.jsx(t.code,{children:`getByPhone`}),` search method:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: GeoPhoneMap`}),` — The found tree node with country and mask information.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`phone?: string`}),` — The remaining part of the number after separating the country code.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geophonemapinfofull`,children:c.jsx(t.code,{children:`GeoPhoneMapInfoFull`})}),`
`,c.jsxs(t.p,{children:[`Extended result of the `,c.jsx(t.code,{children:`getByPhoneFull`}),` method (extends `,c.jsx(t.code,{children:`GeoPhoneMapInfo`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`full: string`}),` — Full phone number (digits only).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format: string`}),` — Formatted phone number according to the mask (supports partial formatting when `,c.jsx(t.code,{children:`isPartial`}),` is `,c.jsx(t.code,{children:`true`}),`, or returns the original string if no mask matches).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask: string`}),` — Phone number formatted with the mask (`,c.jsx(t.code,{children:`+7-999-123-45-67`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`e164: string`}),` — Phone number in E.164 format (`,c.jsx(t.code,{children:`+79991234567`}),`, or empty string when there are no digits).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`digits: string`}),` — Digits-only phone number (`,c.jsx(t.code,{children:`79991234567`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`internal-symbols-within-logic`,children:`Internal Symbols (Within Logic)`}),`
`,c.jsxs(t.p,{children:[`The class's internal logic replaces `,c.jsx(t.code,{children:`*`}),` symbols in the mask with a special symbol depending on regional rules:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`~`}),` — for Russia (internal code `,c.jsx(t.code,{children:`'8'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`=`}),` — for regions with internal code `,c.jsx(t.code,{children:`'0'`}),` (e.g., Germany).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`?`}),` — for regions with internal code `,c.jsx(t.code,{children:`'06'`}),` (e.g., Hungary).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$`}),` — for regions with internal code `,c.jsx(t.code,{children:`'4'`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const mapInfo = GeoPhone.getByCode('RU')
console.log(mapInfo?.mask[0]) // '+~-***-***-**-**'
`})}),`
`,c.jsx(t.h3,{id:`complete-phone-parsing--formatting`,children:`Complete Phone Parsing & Formatting`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const result = GeoPhone.getByPhoneFull('+7 (999) 123-45-67')
console.log(result.item?.value) // 'RU'
console.log(result.phone)       // '9991234567'
console.log(result.full)        // '79991234567'
console.log(result.format)      // '+7-999-123-45-67'
console.log(result.mask)        // '+7-999-123-45-67'
console.log(result.e164)        // '+79991234567'
console.log(result.digits)      // '79991234567'

// Partial formatting for an incomplete phone number
const partial = GeoPhone.getByPhoneFull('+7 (999) 123', true)
console.log(partial.format)     // '+7-999-123'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};