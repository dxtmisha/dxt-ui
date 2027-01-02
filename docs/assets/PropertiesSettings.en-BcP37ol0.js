import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesSettings - Component Settings`}),`
`,c.jsx(t.h1,{id:`propertiessettings-class`,children:`PropertiesSettings Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesSettings`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesSettings`}),` class is responsible for automatically searching for and loading component configuration files (settings) across all active designs. It scans specialized `,c.jsx(t.code,{children:`settings`}),` directories and merges the identified tokens into a unified registry, which is then used for stylesheet generation and typing.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Scanning`}),` — independently discovers all component folders within `,c.jsx(t.code,{children:`components`}),` and `,c.jsx(t.code,{children:`constructor`}),` paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Design Support`}),` — loads settings for each design separately and combines them contextually.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Constructor Integration`}),` — includes specialized logic for collecting component constructor properties (`,c.jsx(t.code,{children:`dxt.constructor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardization`}),` — automatically transforms raw data from settings files into a standardized property format via `,c.jsx(t.code,{children:`PropertiesStandard`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the settings resolver, pass a `,c.jsx(t.code,{children:`PropertiesPath`}),` instance to the constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesPath`}),` — the object for working with design system paths.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pathHandler = new PropertiesPath()
const settings = new PropertiesSettings(pathHandler)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Returns a unified list of all settings properties found in the system. This includes both the individual component settings for each design and the shared component constructor properties.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PropertyList`}),` — an object containing all loaded and standardized settings.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const allSettings = settings.get();
// Result: { basic: { button: { ... } }, 'dxt.constructor': { ... } }
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-settings-collection-process`,children:`The Settings Collection Process`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesSettings`}),` performs its data search in several stages:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Determination`}),`: The class retrieves the current paths to `,c.jsx(t.code,{children:`settings`}),` directories for each design via the path manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Directory Scanning`}),`: For each identified path, all subdirectories (component names) are scanned.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File Reading`}),`: Within each component folder, a token file (settings) is searched for and read via `,c.jsx(t.code,{children:`PropertiesFile`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalization`}),`: The retrieved data is processed through `,c.jsx(t.code,{children:`PropertiesStandard`}),` to bring it into a uniform format (`,c.jsx(t.code,{children:`PropertyItem`}),`), including converting names to kebab-case.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Constructor Generation`}),`: Simultaneously, `,c.jsx(t.code,{children:`getConstructorProperties()`}),` is called, which forms meta-data for the component constructor based on the list of identified folders.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`collecting-all-system-settings`,children:`Collecting All System Settings`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const settingsManager = new PropertiesSettings(new PropertiesPath())
const config = settingsManager.get()

// config now contains all component variables for all themes
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};