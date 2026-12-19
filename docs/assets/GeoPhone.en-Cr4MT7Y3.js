import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/GeoPhone - Phone Masks`}),`
`,c.jsx(n.h1,{id:`geophone-class`,children:`GeoPhone Class`}),`
`,c.jsxs(n.p,{children:[`A specialized class for storing and processing international phone number masks. It provides a mechanism for identifying a country by a phone number string, formatting raw numbers into localized masks, and managing a complex map of phone codes based on a prefix tree. The class is closely integrated with `,c.jsx(n.code,{children:`Geo`}),` data, allowing for automatic mask determination based on the user's current locale or provided country codes.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Matching`}),` — Dynamically determines the appropriate country and mask pattern through recursive searching in a prefix tree.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefix Tree Optimization`}),` — Uses a specialized `,c.jsx(n.code,{children:`map`}),` structure (Trie) for high-performance searching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Normalization`}),` — Automatically handles regional dialing variations such as leading zeros or national prefixes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardized Formatting`}),` — Converts raw numeric strings into readable formats.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.p,{children:`You can use the static methods of the class for rapid country identification by phone number or formatting.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoPhone } from '@dxtmisha/functional-basic'

// Identify country by phone number
const info = GeoPhone.getByPhone('79001234567')
console.log(info.item?.value) // 'RU'

// Full information and mask formatting
const fullInfo = GeoPhone.getByPhoneFull('+7 (900) 123-45-67')
console.log(fullInfo.format) // '+7-900-123-45-67'
console.log(GeoPhone.cleanPhone('+7 (900) 123-45-67')) // '79001234567'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): GeoPhoneValue[]`}),` — Returns a complete, sorted, flat list of all registered international phone metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMap(): Record<string, GeoPhoneMap>`}),` — Returns the root node of the internal prefix tree used for searching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Clears the cached phone list and prefix map so they are rebuilt on the next access (useful after `,c.jsx(n.code,{children:`Geo.add()`}),` or in tests).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`selection--formatting`,children:`Selection & Formatting`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code: string): GeoPhoneValue | undefined`}),` — Retrieves phone metadata associated with a specific country code (including alternative country aliases).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCode(code: string): GeoPhoneMap | undefined`}),` — Returns complete mask information for a given country code, including all alternative subcode masks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCodes(code: string): string[]`}),` — Returns a list of distinct dial codes for a country, including alternative subcodes when present (e.g., `,c.jsx(n.code,{children:`['1-809', '1-829', '1-849']`}),` for `,c.jsx(n.code,{children:`DO`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByPhone(phone: string): GeoPhoneMapInfo`}),` — Analyzes a phone number string to extract information and the suitable mask.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByPhoneFull(phone: string, isPartial?: boolean): GeoPhoneMapInfoFull`}),` — Returns extended phone number information, including the cleaned digit string (`,c.jsx(n.code,{children:`full`}),`) and the formatted phone number (`,c.jsx(n.code,{children:`format`}),`). When `,c.jsx(n.code,{children:`isPartial`}),` is `,c.jsx(n.code,{children:`true`}),`, incomplete phone numbers are also formatted using the closest fitting mask.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanPhone(value: string): string`}),` — Removes all non-digit characters from a phone string.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`protected-auxiliary-methods-protected`,children:[`Protected Auxiliary Methods (`,c.jsx(n.code,{children:`protected`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toMask(phone: string, masks?: readonly string[], isRemoveZero?: boolean, isPartial?: boolean): string | undefined`}),` — Converts a raw numeric phone string into a formatted version according to the mask (supports partial formatting when `,c.jsx(n.code,{children:`isPartial`}),` is `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeZero(phone: string): string`}),` — Standardizes the internal representation of a number by removing leading zeros or adjusting regional prefixes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(n.h3,{id:`geophonevalue`,children:c.jsx(n.code,{children:`GeoPhoneValue`})}),`
`,c.jsx(n.p,{children:`Basic metadata structure for each country's phone configuration:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone: number`}),` — Phone country code (e.g., `,c.jsx(n.code,{children:`7`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`within?: string`}),` — Internal dialing rule code (used to select the special symbol in the mask).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`withinSkip?: boolean`}),` — Skips replacing `,c.jsx(n.code,{children:`*`}),` placeholders with the internal `,c.jsx(n.code,{children:`within`}),` symbol in country masks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string[]`}),` — Array of mask patterns assigned to the country.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Country identifier (ISO 3166).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemap`,children:c.jsx(n.code,{children:`GeoPhoneMap`})}),`
`,c.jsx(n.p,{children:`A node in the internal prefix tree (Trie) used for searching:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: GeoPhoneValue[]`}),` — List of all items available in this branch of the tree.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`info: GeoPhoneValue | undefined`}),` — Phone metadata if the current node is a complete code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string | undefined`}),` — Country identifier for this node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string[]`}),` — Array of masks with substituted internal symbols (`,c.jsx(n.code,{children:`~`}),`, `,c.jsx(n.code,{children:`=`}),`, `,c.jsx(n.code,{children:`$`}),`, `,c.jsx(n.code,{children:`?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maskFull: string[]`}),` — Full masks including the international code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next: Record<string, GeoPhoneMap>`}),` — Pointers to the next digits in the search tree.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemapinfo`,children:c.jsx(n.code,{children:`GeoPhoneMapInfo`})}),`
`,c.jsxs(n.p,{children:[`Result of the `,c.jsx(n.code,{children:`getByPhone`}),` search method:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: GeoPhoneMap`}),` — The found tree node with country and mask information.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone?: string`}),` — The remaining part of the number after separating the country code.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemapinfofull`,children:c.jsx(n.code,{children:`GeoPhoneMapInfoFull`})}),`
`,c.jsxs(n.p,{children:[`Extended result of the `,c.jsx(n.code,{children:`getByPhoneFull`}),` method (extends `,c.jsx(n.code,{children:`GeoPhoneMapInfo`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`full: string`}),` — Full phone number (digits only).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: string`}),` — Formatted phone number according to the mask (supports partial formatting when `,c.jsx(n.code,{children:`isPartial`}),` is `,c.jsx(n.code,{children:`true`}),`, or returns the original string if no mask matches).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string`}),` — Phone number formatted with the mask (`,c.jsx(n.code,{children:`+7-999-123-45-67`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`e164: string`}),` — Phone number in E.164 format (`,c.jsx(n.code,{children:`+79991234567`}),`, or empty string when there are no digits).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`digits: string`}),` — Digits-only phone number (`,c.jsx(n.code,{children:`79991234567`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`internal-symbols-within-logic`,children:`Internal Symbols (Within Logic)`}),`
`,c.jsxs(n.p,{children:[`The class's internal logic replaces `,c.jsx(n.code,{children:`*`}),` symbols in the mask with a special symbol depending on regional rules:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`~`}),` — for Russia (internal code `,c.jsx(n.code,{children:`'8'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`=`}),` — for regions with internal code `,c.jsx(n.code,{children:`'0'`}),` (e.g., Germany).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`?`}),` — for regions with internal code `,c.jsx(n.code,{children:`'06'`}),` (e.g., Hungary).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$`}),` — for regions with internal code `,c.jsx(n.code,{children:`'4'`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const mapInfo = GeoPhone.getByCode('RU')
console.log(mapInfo?.mask[0]) // '+~-***-***-**-**'
`})}),`
`,c.jsx(n.h3,{id:`complete-phone-parsing--formatting`,children:`Complete Phone Parsing & Formatting`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const result = GeoPhone.getByPhoneFull('+7 (999) 123-45-67')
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};