import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesKeys - Key Semantic Transformer`}),`
`,c.jsx(t.h1,{id:`propertieskeys-class`,children:`PropertiesKeys Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesKeys`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesKeys`}),` class is a specialized static utility designed to parse and transform the semantic meaning of design token keys. It acts as the "grammatical engine" for property names, distinguishing between functional data keys and architectural metadata keys. By providing mechanisms for normalization, type-aware prefixing, and special symbol detection, it ensures that token keys remain consistent and predictable regardless of their source format (JSON, SCSS, or internal state).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Metadata Identification`}),` — Detects protected system keys like `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`type`}),`, and underscored internal properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prefix Normalization`}),` — Automatically strips architectural symbols (like `,c.jsx(t.code,{children:`=`}),` or `,c.jsx(t.code,{children:`|`}),`) to extract the pure semantic name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Casing Orchestration`}),` — Integrates with `,c.jsx(t.code,{children:`toCamelCase`}),` to maintain consistent naming conventions across the token tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Aware Re-keying`}),` — Dynamically transforms keys based on their category (e.g., prepending `,c.jsx(t.code,{children:`media-`}),` to media tokens or `,c.jsx(t.code,{children:`container-`}),` to container queries).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SCSS Compatibility`}),` — Handles special formatting for SCSS-compatible keys, including leading ampersands.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`As a static utility class, `,c.jsx(t.code,{children:`PropertiesKeys`}),` does not require instantiation and is ready to use upon import.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Check if a key is a metadata field
const isReserved = PropertiesKeys.isSpecialKey('type')

// Resolve a clean semantic name
const cleanName = PropertiesKeys.getName('=primary-color')
// Returns: "primaryColor"
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSeparator(name): boolean`}),` — checks if name is a token structure separator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSpecialKey(key): boolean`}),` — checks if the key is a reserved system metadata field.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFull(name): boolean`}),` — determines if the name is an absolute/complete definition.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name, camelCase?): string`}),` — normalizes a key by stripping prefixes and optionally applying camelCase.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reKey(key, type?): string`}),` — transforms a key based on its architectural type (media, container, scss, etc.).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-key-transformation-pipeline`,children:`The Key Transformation Pipeline`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesKeys`}),` manages the translation logic between raw input formats and standardized internal tokens:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Semantic Extraction`}),`: When `,c.jsx(t.code,{children:`getName()`}),` is called, the class uses `,c.jsx(t.code,{children:`PropertiesTypes`}),` regex triggers to identify and remove control symbols (like `,c.jsx(t.code,{children:`=`}),` which signifies an immutable value).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Contextual Prefixing`}),`: In the `,c.jsx(t.code,{children:`reKey()`}),` flow, the class checks the `,c.jsx(t.code,{children:`_type`}),` of the token. If it identifies a `,c.jsx(t.code,{children:`media`}),` type, it intelligently ensures the key reflects this role (e.g., `,c.jsx(t.code,{children:`desktop`}),` becomes `,c.jsx(t.code,{children:`mediaDesktop`}),`), avoiding redundant prefixes if they already exist.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Internal State Protection`}),`: The `,c.jsx(t.code,{children:`isSpecialKey()`}),` check is crucial for traversal engines; it prevents the processing of internal machinery (keys starting with `,c.jsx(t.code,{children:`_`}),`) as if they were actual user-defined design tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Platform Adaptation`}),`: For SCSS generation, the class specifically handles prefixing with `,c.jsx(t.code,{children:`&`}),`, allowing design tokens to be directly usable in nested style declarations.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};