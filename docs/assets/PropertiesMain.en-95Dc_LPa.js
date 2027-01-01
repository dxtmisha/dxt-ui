import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesMain - Global Token Orchestrator`}),`
`,c.jsx(n.h1,{id:`propertiesmain-class`,children:`PropertiesMain Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesMain`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesMain`}),` class is the high-level orchestrator responsible for synthesizing the global design token tree. It manages the entire lifecycle of "main" tokens—from filesystem discovery and raw reading to multi-stage semantic transformation and hierarchical merging. By abstracting the complexities of modular property loading, it provides a unified entry point for obtaining fully resolved and standardized design configurations.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Pipeline Orchestration`}),` — Integrates multiple utilities (`,c.jsx(n.code,{children:`Import`}),`, `,c.jsx(n.code,{children:`Standard`}),`, `,c.jsx(n.code,{children:`Convector`}),`) into a single cohesive loading sequence.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design-Centric Discovery`}),` — Leverages `,c.jsx(n.code,{children:`PropertiesPath`}),` to automatically locate and process tokens for all active design themes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Configuration Merging`}),` — Supports hot-swapping or layering settings onto the global tree through deep recursive synchronization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structural Integrity Enforcement`}),` — Automatically applies structural wrapping and separators to ensure tokens are correctly categorized and accessible.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Internal State Synchronization`}),` — Preserves internal engine flags (properties starting with `,c.jsx(n.code,{children:`_`}),`) during configuration updates.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`PropertiesMain(path)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesPath`}),` — an instance of the class responsible for filesystem discovery and path resolution.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Initialize the prerequisite path manager
const pathManager = new PropertiesPath(['packages', 'tokens'])

// 2. Create the main token orchestrator
const main = new PropertiesMain(pathManager)

// 3. Resolve the complete global property tree
const globalTokens = main.get()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): PropertyList`}),` — performs the full transformation pipeline and returns all resolved main tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySettings(list): PropertyList`}),` — merges a custom settings cluster into the global token tree.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-global-transformation-pipeline`,children:`The Global Transformation Pipeline`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`get()`}),` is invoked, `,c.jsx(n.code,{children:`PropertiesMain`}),` executes the following sequence for every design discovered:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reading`}),`: Fetches raw data from the filesystem using `,c.jsx(n.code,{children:`PropertiesTool`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Semantic Conversion`}),`: Passes data through `,c.jsx(n.code,{children:`PropertiesConvector`}),` to transform raw values into tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardization`}),`: Normalizes structures via `,c.jsx(n.code,{children:`PropertiesStandard`}),` to ensure consistent object shapes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Link Resolution`}),`: Utilizes `,c.jsx(n.code,{children:`PropertiesImport`}),` to recursively fetch and merge any external file references.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structural Finalization`}),`: If necessary, it splits keys via `,c.jsx(n.code,{children:`PropertiesSeparator`}),` and applies `,c.jsx(n.code,{children:`PropertiesWrap`}),` to organize tokens into their final hierarchical containers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Synthesis`}),`: Combines processed data from all designs into a single `,c.jsx(n.code,{children:`PropertyList`}),` where keys represent top-level design names.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};