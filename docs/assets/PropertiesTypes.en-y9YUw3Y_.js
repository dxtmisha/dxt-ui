import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesTypes - Property Types`}),`
`,c.jsx(t.h1,{id:`propertiestypes-class`,children:`PropertiesTypes Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesTypes`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesTypes`}),` class serves as a system directory and analyzer for property types within the design system. Its primary role is to determine the property category (variable, selector, state, media query, etc.) based on special prefix symbols or key naming conventions.`]}),`
`,c.jsx(t.h2,{id:`symbols-and-types-mapping`,children:`Symbols and Types Mapping`}),`
`,c.jsx(t.p,{children:`The system utilizes the following mapping of symbols to types:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$`}),` — `,c.jsx(t.strong,{children:`var`}),` (CSS variable)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`::`}),` — `,c.jsx(t.strong,{children:`virtual`}),` (virtual element)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`:`}),` — `,c.jsx(t.strong,{children:`selector`}),` (SCSS selector)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`~`}),` — `,c.jsx(t.strong,{children:`state`}),` (state, e.g., :hover)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#`}),` — `,c.jsx(t.strong,{children:`subclass`}),` (subclass)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@@`}),` — `,c.jsx(t.strong,{children:`linkClass`}),` (link to a class)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@`}),` — `,c.jsx(t.strong,{children:`link`}),` (link to a token)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&&`}),` — `,c.jsx(t.strong,{children:`root`}),` (SCSS @at-root)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&`}),` — `,c.jsx(t.strong,{children:`scss`}),` (SCSS selector)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--`}),` — `,c.jsx(t.strong,{children:`none`}),` (ignored property)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class contains only static methods and does not require instantiation via `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Using static methods
const type = PropertiesTypes.getTypeInName('$primary-color')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`isintype`,children:c.jsx(t.code,{children:`isInType`})}),`
`,c.jsx(t.p,{children:`Checks if the current property type is included in the specified list of allowed types. Used for filtering properties during the generation of specific blocks (e.g., media queries only).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: PropertyItem['_type']`}),` — the property type to verify.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: PropertyType[]`}),` — an array of allowed types.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the type matches one in the list.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isMedia = PropertiesTypes.isInType(type, ['media', 'media-max']);
`})}),`
`,c.jsx(t.h3,{id:`istypeinname`,children:c.jsx(t.code,{children:`isTypeInName`})}),`
`,c.jsx(t.p,{children:`Determines if the provided name string (key) contains any of the reserved type symbols at the beginning.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — the property key name.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if a type symbol is identified.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const hasSymbol = PropertiesTypes.isTypeInName('$myVar');
// Result: true
`})}),`
`,c.jsx(t.h3,{id:`iscontainertype-propertyitem_type-boolean`,children:c.jsx(t.code,{children:`isContainer(type: PropertyItem['_type']): boolean`})}),`
`,c.jsx(t.p,{children:`Checks if the property type is a container query type.`}),`
`,c.jsx(t.h3,{id:`isscssname-string-boolean`,children:c.jsx(t.code,{children:`isScss(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Checks if the property name is a special SCSS variable.`}),`
`,c.jsx(t.h3,{id:`isrootname-string-boolean`,children:c.jsx(t.code,{children:`isRoot(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Checks if the property targets the root level (:root).`}),`
`,c.jsx(t.h3,{id:`ismedia`,children:c.jsx(t.code,{children:`isMedia`})}),`
`,c.jsxs(t.p,{children:[`A specialized check to determine if the property type refers to media queries (`,c.jsx(t.code,{children:`media`}),` or `,c.jsx(t.code,{children:`media-max`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: PropertyItem['_type']`}),` — the property type.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if it is a media type.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (PropertiesTypes.isMedia(item.type)) { /* ... */ }
`})}),`
`,c.jsx(t.h3,{id:`gettypeinname`,children:c.jsx(t.code,{children:`getTypeInName`})}),`
`,c.jsxs(t.p,{children:[`The primary method for extracting the type from a key name. If a special symbol is found at the beginning of the key, the method returns its corresponding type. If no symbol is found but the key contains a `,c.jsx(t.code,{children:`|`}),` separator, the portion before the separator is converted to kebab-case and returned as the type.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — the property key name.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PropertyItem['_type']`}),` — the identified type ID or `,c.jsx(t.code,{children:`null`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const type1 = PropertiesTypes.getTypeInName('$color'); // 'var'
const type2 = PropertiesTypes.getTypeInName('custom|value'); // 'custom'
`})}),`
`,c.jsx(t.h3,{id:`getbysymbol`,children:c.jsx(t.code,{children:`getBySymbol`})}),`
`,c.jsx(t.p,{children:`Returns the type name assigned to a specific symbol or string.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — the symbol (e.g., `,c.jsx(t.code,{children:`$`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — the type name (e.g., `,c.jsx(t.code,{children:`var`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const typeName = PropertiesTypes.getBySymbol('$'); // 'var'
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-recognition-mechanism-via-regexp`,children:`The Recognition Mechanism via RegExp`}),`
`,c.jsxs(t.p,{children:[`The symbol search in `,c.jsx(t.code,{children:`PropertiesTypes`}),` is implemented through a dynamic regular expression formed from the `,c.jsx(t.code,{children:`SYMBOLS`}),` dictionary keys. The `,c.jsx(t.code,{children:`getExpSymbols`}),` method creates an expression that:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Searches for reserved symbols at the start of the string (e.g., `,c.jsx(t.code,{children:`@`}),`, `,c.jsx(t.code,{children:`&&`}),`, `,c.jsx(t.code,{children:`~`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Searches for custom named types before a vertical bar (e.g., `,c.jsx(t.code,{children:`media|...`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Groups the results for efficient type extraction by the `,c.jsx(t.code,{children:`getTypeInName`}),` method.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`identifying-types-during-token-parsing`,children:`Identifying Types During Token Parsing`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const keys = ['$primary', ':hover', '@link'];

keys.forEach(key => {
  console.log(\`\${key} is type: \${PropertiesTypes.getTypeInName(key)}\`);
});
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};