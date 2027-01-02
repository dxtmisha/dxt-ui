import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignWiki - Wiki Registry Generator`}),`
`,c.jsx(t.h1,{id:`designwiki-class`,children:`DesignWiki Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignWiki`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignWiki`}),` class provides essential infrastructure for the project's documentation system. It automates the creation and initialization of the central wiki configuration file, ensuring that the documentation engine (Storybook) has a stable and typed registry to store component arguments and metadata.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Initialization`}),` — Detects missing wiki configuration files and creates them with a standard structure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Typed Registry`}),` — Generates configurations using the `,c.jsx(t.code,{children:`StorybookArgsToList`}),` type to ensure full integration with the documentation framework.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Project-Specific Aliasing`}),` — Uses the design system's name (from `,c.jsx(t.code,{children:`PropertiesConfig`}),`) to create unique, project-aware registry variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Execution`}),` — Implements existence checks before writing, preventing accidental overwriting of existing documentation configurations.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`The class does not require any parameters for initialization. It uses global configurations from the environment.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const wikiGenerator = new DesignWiki()
wikiGenerator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Triggers the wiki initialization process.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-wiki-initialization-flow`,children:`The Wiki Initialization Flow`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`make()`}),` is executed, the class follows this internal logic:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Resolution`}),`: It uses preconfigured directory paths (`,c.jsx(t.code,{children:`UI_DIRS_WIKI`}),`) and file names (`,c.jsx(t.code,{children:`UI_FILE_NAME_WIKI`}),`) to locate the target configuration file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Existence Check`}),`: It queries the file system via `,c.jsx(t.code,{children:`PropertiesFile.is()`}),` to determine if the `,c.jsx(t.code,{children:`.ts`}),` configuration file already exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Registry Generation`}),`: If missing, it fetches the current design system name and constructs a TypeScript template:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`It imports the necessary `,c.jsx(t.code,{children:`StorybookArgsToList`}),` type.`]}),`
`,c.jsxs(t.li,{children:[`It exports a constant named `,c.jsx(t.code,{children:`wiki[DesignName]`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Persistence`}),`: Writes the generated template to the file system, ensuring the documentation engine can immediately begin importing it.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`integration-with-storybook`,children:`Integration with Storybook`}),`
`,c.jsxs(t.p,{children:[`By centralizing the creation of this registry, `,c.jsx(t.code,{children:`DesignWiki`}),` ensures that all developers working on components have a consistent place to document props and states. This registry acts as the "source of truth" for the interactive documentation, allowing Storybook to dynamically render component controls based on the metadata stored here.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};