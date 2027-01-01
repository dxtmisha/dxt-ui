import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesTypes - Property Types`}),`
`,c.jsx(n.h1,{id:`propertiestypes-class`,children:`PropertiesTypes Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesTypes`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesTypes`}),` class serves as a system directory and analyzer for property types within the design system. Its primary role is to determine the property category (variable, selector, state, media query, etc.) based on special prefix symbols or key naming conventions.`]}),`
`,c.jsx(n.h2,{id:`symbols-and-types-mapping`,children:`Symbols and Types Mapping`}),`
`,c.jsx(n.p,{children:`The system utilizes the following mapping of symbols to types:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$`}),` — `,c.jsx(n.strong,{children:`var`}),` (CSS variable)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`::`}),` — `,c.jsx(n.strong,{children:`virtual`}),` (virtual element)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`:`}),` — `,c.jsx(n.strong,{children:`selector`}),` (SCSS selector)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`~`}),` — `,c.jsx(n.strong,{children:`state`}),` (state, e.g., :hover)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#`}),` — `,c.jsx(n.strong,{children:`subclass`}),` (subclass)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@@`}),` — `,c.jsx(n.strong,{children:`linkClass`}),` (link to a class)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@`}),` — `,c.jsx(n.strong,{children:`link`}),` (link to a token)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&&`}),` — `,c.jsx(n.strong,{children:`root`}),` (SCSS @at-root)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&`}),` — `,c.jsx(n.strong,{children:`scss`}),` (SCSS selector)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--`}),` — `,c.jsx(n.strong,{children:`none`}),` (ignored property)`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class contains only static methods and does not require instantiation via `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Using static methods
const type = PropertiesTypes.getTypeInName('$primary-color')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`isintype`,children:c.jsx(n.code,{children:`isInType`})}),`
`,c.jsx(n.p,{children:`Checks if the current property type is included in the specified list of allowed types. Used for filtering properties during the generation of specific blocks (e.g., media queries only).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: PropertyItem['_type']`}),` — the property type to verify.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: PropertyType[]`}),` — an array of allowed types.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the type matches one in the list.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isMedia = PropertiesTypes.isInType(type, ['media', 'media-max']);
`})}),`
`,c.jsx(n.h3,{id:`istypeinname`,children:c.jsx(n.code,{children:`isTypeInName`})}),`
`,c.jsx(n.p,{children:`Determines if the provided name string (key) contains any of the reserved type symbols at the beginning.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the property key name.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if a type symbol is identified.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const hasSymbol = PropertiesTypes.isTypeInName('$myVar');
// Result: true
`})}),`
`,c.jsx(n.h3,{id:`iscontainertype-propertyitem_type-boolean`,children:c.jsx(n.code,{children:`isContainer(type: PropertyItem['_type']): boolean`})}),`
`,c.jsx(n.p,{children:`Checks if the property type is a container query type.`}),`
`,c.jsx(n.h3,{id:`isscssname-string-boolean`,children:c.jsx(n.code,{children:`isScss(name: string): boolean`})}),`
`,c.jsx(n.p,{children:`Checks if the property name is a special SCSS variable.`}),`
`,c.jsx(n.h3,{id:`isrootname-string-boolean`,children:c.jsx(n.code,{children:`isRoot(name: string): boolean`})}),`
`,c.jsx(n.p,{children:`Checks if the property targets the root level (:root).`}),`
`,c.jsx(n.h3,{id:`ismedia`,children:c.jsx(n.code,{children:`isMedia`})}),`
`,c.jsxs(n.p,{children:[`A specialized check to determine if the property type refers to media queries (`,c.jsx(n.code,{children:`media`}),` or `,c.jsx(n.code,{children:`media-max`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: PropertyItem['_type']`}),` — the property type.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if it is a media type.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (PropertiesTypes.isMedia(item.type)) { /* ... */ }
`})}),`
`,c.jsx(n.h3,{id:`gettypeinname`,children:c.jsx(n.code,{children:`getTypeInName`})}),`
`,c.jsxs(n.p,{children:[`The primary method for extracting the type from a key name. If a special symbol is found at the beginning of the key, the method returns its corresponding type. If no symbol is found but the key contains a `,c.jsx(n.code,{children:`|`}),` separator, the portion before the separator is converted to kebab-case and returned as the type.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the property key name.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`PropertyItem['_type']`}),` — the identified type ID or `,c.jsx(n.code,{children:`null`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const type1 = PropertiesTypes.getTypeInName('$color'); // 'var'
const type2 = PropertiesTypes.getTypeInName('custom|value'); // 'custom'
`})}),`
`,c.jsx(n.h3,{id:`getbysymbol`,children:c.jsx(n.code,{children:`getBySymbol`})}),`
`,c.jsx(n.p,{children:`Returns the type name assigned to a specific symbol or string.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the symbol (e.g., `,c.jsx(n.code,{children:`$`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — the type name (e.g., `,c.jsx(n.code,{children:`var`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const typeName = PropertiesTypes.getBySymbol('$'); // 'var'
`})}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-recognition-mechanism-via-regexp`,children:`The Recognition Mechanism via RegExp`}),`
`,c.jsxs(n.p,{children:[`The symbol search in `,c.jsx(n.code,{children:`PropertiesTypes`}),` is implemented through a dynamic regular expression formed from the `,c.jsx(n.code,{children:`SYMBOLS`}),` dictionary keys. The `,c.jsx(n.code,{children:`getExpSymbols`}),` method creates an expression that:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Searches for reserved symbols at the start of the string (e.g., `,c.jsx(n.code,{children:`@`}),`, `,c.jsx(n.code,{children:`&&`}),`, `,c.jsx(n.code,{children:`~`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Searches for custom named types before a vertical bar (e.g., `,c.jsx(n.code,{children:`media|...`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Groups the results for efficient type extraction by the `,c.jsx(n.code,{children:`getTypeInName`}),` method.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`identifying-types-during-token-parsing`,children:`Identifying Types During Token Parsing`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const keys = ['$primary', ':hover', '@link'];

keys.forEach(key => {
  console.log(\`\${key} is type: \${PropertiesTypes.getTypeInName(key)}\`);
});
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};