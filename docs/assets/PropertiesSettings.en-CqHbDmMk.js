import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesSettings - Component Settings`}),`
`,c.jsx(n.h1,{id:`propertiessettings-class`,children:`PropertiesSettings Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesSettings`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesSettings`}),` class is responsible for automatically searching for and loading component configuration files (settings) across all active designs. It scans specialized `,c.jsx(n.code,{children:`settings`}),` directories and merges the identified tokens into a unified registry, which is then used for stylesheet generation and typing.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Scanning`}),` — independently discovers all component folders within `,c.jsx(n.code,{children:`components`}),` and `,c.jsx(n.code,{children:`constructor`}),` paths.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Design Support`}),` — loads settings for each design separately and combines them contextually.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Constructor Integration`}),` — includes specialized logic for collecting component constructor properties (`,c.jsx(n.code,{children:`dxt.constructor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardization`}),` — automatically transforms raw data from settings files into a standardized property format via `,c.jsx(n.code,{children:`PropertiesStandard`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the settings resolver, pass a `,c.jsx(n.code,{children:`PropertiesPath`}),` instance to the constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesPath`}),` — the object for working with design system paths.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pathHandler = new PropertiesPath()
const settings = new PropertiesSettings(pathHandler)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Returns a unified list of all settings properties found in the system. This includes both the individual component settings for each design and the shared component constructor properties.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — an object containing all loaded and standardized settings.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const allSettings = settings.get();
// Result: { basic: { button: { ... } }, 'dxt.constructor': { ... } }
`})}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-settings-collection-process`,children:`The Settings Collection Process`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesSettings`}),` performs its data search in several stages:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Determination`}),`: The class retrieves the current paths to `,c.jsx(n.code,{children:`settings`}),` directories for each design via the path manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Directory Scanning`}),`: For each identified path, all subdirectories (component names) are scanned.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File Reading`}),`: Within each component folder, a token file (settings) is searched for and read via `,c.jsx(n.code,{children:`PropertiesFile`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalization`}),`: The retrieved data is processed through `,c.jsx(n.code,{children:`PropertiesStandard`}),` to bring it into a uniform format (`,c.jsx(n.code,{children:`PropertyItem`}),`), including converting names to kebab-case.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Constructor Generation`}),`: Simultaneously, `,c.jsx(n.code,{children:`getConstructorProperties()`}),` is called, which forms meta-data for the component constructor based on the list of identified folders.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`collecting-all-system-settings`,children:`Collecting All System Settings`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const settingsManager = new PropertiesSettings(new PropertiesPath())
const config = settingsManager.get()

// config now contains all component variables for all themes
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};