import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesMain - Global Token Orchestrator`}),`
`,c.jsx(t.h1,{id:`propertiesmain-class`,children:`PropertiesMain Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesMain`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesMain`}),` class is the high-level orchestrator responsible for synthesizing the global design token tree. It manages the entire lifecycle of "main" tokens—from filesystem discovery and raw reading to multi-stage semantic transformation and hierarchical merging. By abstracting the complexities of modular property loading, it provides a unified entry point for obtaining fully resolved and standardized design configurations.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Pipeline Orchestration`}),` — Integrates multiple utilities (`,c.jsx(t.code,{children:`Import`}),`, `,c.jsx(t.code,{children:`Standard`}),`, `,c.jsx(t.code,{children:`Convector`}),`) into a single cohesive loading sequence.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design-Centric Discovery`}),` — Leverages `,c.jsx(t.code,{children:`PropertiesPath`}),` to automatically locate and process tokens for all active design themes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Configuration Merging`}),` — Supports hot-swapping or layering settings onto the global tree through deep recursive synchronization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structural Integrity Enforcement`}),` — Automatically applies structural wrapping and separators to ensure tokens are correctly categorized and accessible.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Internal State Synchronization`}),` — Preserves internal engine flags (properties starting with `,c.jsx(t.code,{children:`_`}),`) during configuration updates.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`PropertiesMain(path)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesPath`}),` — an instance of the class responsible for filesystem discovery and path resolution.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Initialize the prerequisite path manager
const pathManager = new PropertiesPath(['packages', 'tokens'])

// 2. Create the main token orchestrator
const main = new PropertiesMain(pathManager)

// 3. Resolve the complete global property tree
const globalTokens = main.get()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): PropertyList`}),` — performs the full transformation pipeline and returns all resolved main tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySettings(list): PropertyList`}),` — merges a custom settings cluster into the global token tree.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-global-transformation-pipeline`,children:`The Global Transformation Pipeline`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`get()`}),` is invoked, `,c.jsx(t.code,{children:`PropertiesMain`}),` executes the following sequence for every design discovered:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reading`}),`: Fetches raw data from the filesystem using `,c.jsx(t.code,{children:`PropertiesTool`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Semantic Conversion`}),`: Passes data through `,c.jsx(t.code,{children:`PropertiesConvector`}),` to transform raw values into tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardization`}),`: Normalizes structures via `,c.jsx(t.code,{children:`PropertiesStandard`}),` to ensure consistent object shapes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Link Resolution`}),`: Utilizes `,c.jsx(t.code,{children:`PropertiesImport`}),` to recursively fetch and merge any external file references.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structural Finalization`}),`: If necessary, it splits keys via `,c.jsx(t.code,{children:`PropertiesSeparator`}),` and applies `,c.jsx(t.code,{children:`PropertiesWrap`}),` to organize tokens into their final hierarchical containers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Synthesis`}),`: Combines processed data from all designs into a single `,c.jsx(t.code,{children:`PropertyList`}),` where keys represent top-level design names.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};