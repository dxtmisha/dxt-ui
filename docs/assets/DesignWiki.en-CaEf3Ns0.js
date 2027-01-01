import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignWiki - Wiki Registry Generator`}),`
`,c.jsx(n.h1,{id:`designwiki-class`,children:`DesignWiki Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignWiki`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignWiki`}),` class provides essential infrastructure for the project's documentation system. It automates the creation and initialization of the central wiki configuration file, ensuring that the documentation engine (Storybook) has a stable and typed registry to store component arguments and metadata.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Initialization`}),` — Detects missing wiki configuration files and creates them with a standard structure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Typed Registry`}),` — Generates configurations using the `,c.jsx(n.code,{children:`StorybookArgsToList`}),` type to ensure full integration with the documentation framework.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Project-Specific Aliasing`}),` — Uses the design system's name (from `,c.jsx(n.code,{children:`PropertiesConfig`}),`) to create unique, project-aware registry variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Execution`}),` — Implements existence checks before writing, preventing accidental overwriting of existing documentation configurations.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`The class does not require any parameters for initialization. It uses global configurations from the environment.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const wikiGenerator = new DesignWiki()
wikiGenerator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Triggers the wiki initialization process.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-wiki-initialization-flow`,children:`The Wiki Initialization Flow`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`make()`}),` is executed, the class follows this internal logic:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Resolution`}),`: It uses preconfigured directory paths (`,c.jsx(n.code,{children:`UI_DIRS_WIKI`}),`) and file names (`,c.jsx(n.code,{children:`UI_FILE_NAME_WIKI`}),`) to locate the target configuration file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Existence Check`}),`: It queries the file system via `,c.jsx(n.code,{children:`PropertiesFile.is()`}),` to determine if the `,c.jsx(n.code,{children:`.ts`}),` configuration file already exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Registry Generation`}),`: If missing, it fetches the current design system name and constructs a TypeScript template:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`It imports the necessary `,c.jsx(n.code,{children:`StorybookArgsToList`}),` type.`]}),`
`,c.jsxs(n.li,{children:[`It exports a constant named `,c.jsx(n.code,{children:`wiki[DesignName]`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Persistence`}),`: Writes the generated template to the file system, ensuring the documentation engine can immediately begin importing it.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`integration-with-storybook`,children:`Integration with Storybook`}),`
`,c.jsxs(n.p,{children:[`By centralizing the creation of this registry, `,c.jsx(n.code,{children:`DesignWiki`}),` ensures that all developers working on components have a consistent place to document props and states. This registry acts as the "source of truth" for the interactive documentation, allowing Storybook to dynamically render component controls based on the metadata stored here.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};