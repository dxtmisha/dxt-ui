import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesItems - Property Tree Coordinator`}),`
`,c.jsx(t.h1,{id:`propertiesitems-class`,children:`PropertiesItems Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesItems`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesItems`}),` class acts as the central coordinator for navigating and searching through complex design property trees. It provides a high-level abstraction layer that hides the intricacies of tree traversal, index decoding, and design-specific filtering. Whether you need to find a specific token by its dotted path, perform a global search across categories, or execute deep recursive operations, `,c.jsx(t.code,{children:`PropertiesItems`}),` serves as the primary engine for property discovery.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design Focusing`}),` — Allows filtering the entire property interaction scope to a single design theme or component cluster.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deep Metadata Resolution`}),` — Translates simple index strings (e.g., `,c.jsx(t.code,{children:`theme.colors.primary`}),`) into comprehensive info objects with full parental context.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Traversal Engine`}),` — Provides consistent `,c.jsx(t.code,{children:`each`}),` and `,c.jsx(t.code,{children:`find`}),` mechanisms for both shallow and deep recursive exploration of the token hierarchy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Semantic Translation`}),` — Automatically handles path normalization, kebab-to-camelCase conversion, and support for special link symbols like `,c.jsx(t.code,{children:`?`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Category & Variable Filtering`}),` — Includes optimized search methods to extract subsets of tokens based on their functional category or variable type.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`PropertiesItems(properties)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — full property list (token tree) to be managed.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Initialize the manager with the token tree
const manager = new PropertiesItems(allTokenData)

// 2. (Optional) Focus the environment on a specific design
manager.setFocusDesign('my-theme')

// 3. Retrieve the filtered structure
const currentTokens = manager.get()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): PropertyList`}),` — returns the current property tree (supports focus filtering).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesigns(): string[]`}),` — returns the list of available design names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(index): PropertyItem`}),` — retrieves a specific property record by index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(index): PropertyItemsItem`}),` — resolves full metadata and parent hierarchy for an index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeys(index): string[]`}),` — decodes path string into normalized key segments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name, item): string`}),` — returns the display property name respecting renames.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getReName(name, item): string`}),` — returns renamed property identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParentsName(parents, variable?): string[]`}),` — returns parent category names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMedia(): PropertyItemsMedia`}),` — returns media queries and breakpoints map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLink(design, component, value): string`}),` — resolves design token link.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLinkToName(design, component, value): void`}),` — binds token to property name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLinkToValue(design, component, value): void`}),` — binds token to property value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLinkForName(design, component, value): void`}),` — resolves link for property name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLinkByDesign(design, value): string`}),` — resolves link respecting design context.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`each(callback, property?): T[]`}),` — performs deep recursive traversal of the property tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`eachMainOnly(callback, property?): T[]`}),` — iterates over primary token properties only.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`find(callback): PropertyItemsItem[]`}),` — searches records matching custom predicates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findCategory(category): PropertyItemsItem[]`}),` — retrieves tokens belonging to specific functional categories.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findVariable(variable): PropertyItemsItem[]`}),` — searches properties by CSS variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFocusDesign(name, design?): boolean`}),` — checks if property belongs to active design.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setFocusDesign(design): this`}),` — scopes operations to a specific design.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write(name): void`}),` — saves properties to file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-metadata-discovery--traversal-flow`,children:`The Metadata Discovery & Traversal Flow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesItems`}),` orchestrates several complex logic flows:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Index Decoding`}),`: When an index like `,c.jsx(t.code,{children:`theme.button-main.color`}),` is requested, it normalizes segments to camelCase and resolves them against the nested `,c.jsx(t.code,{children:`value`}),` objects of the tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Context Management`}),`: During traversal (`,c.jsx(t.code,{children:`each`}),`), the class maintains a `,c.jsx(t.code,{children:`parents`}),` stack, allowing every discovered node to know exactly where it sits in the hierarchy (crucial for generating CSS variables or documentation paths).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design Isolation`}),`: By calling `,c.jsx(t.code,{children:`setFocusDesign()`}),`, users can toggle the "view" of the entire tree. Subsequent calls to `,c.jsx(t.code,{children:`get()`}),` or `,c.jsx(t.code,{children:`each()`}),` will automatically ignore designs that are NOT the focused one or the common `,c.jsx(t.code,{children:`_constructor`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Link Normalization`}),`: Methods like `,c.jsx(t.code,{children:`getLink()`}),` handle the transformation of legacy path symbols (like `,c.jsx(t.code,{children:`??`}),` and `,c.jsx(t.code,{children:`?`}),`) into absolute, fully-qualified property indices by prepending current design and component contexts.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};