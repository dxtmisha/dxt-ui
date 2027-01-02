import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignCommand - Base Design Command Class`}),`
`,c.jsx(t.h1,{id:`designcommand-class`,children:`DesignCommand Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`DesignCommand`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignCommand`}),` class is a base abstract class designed to standardize the generation of files and components within the design system. It provides a common framework for reading templates, performing replacements, and writing resulting code to the project structure.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardized Execution`}),` — Provides a consistent `,c.jsx(t.code,{children:`make()`}),` entry point for all design-related generation tasks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Template Management`}),` — Includes built-in methods for reading samples and applying transformations using specialized replace objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Naming Conventions`}),` — Automatically handles various naming formats (CamelCase, kebab-case, etc.) for both components and projects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structural Integrity`}),` — Utilizes `,c.jsx(t.code,{children:`DesignStructure`}),` to ensure generated files follow the established design system hierarchy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Integration`}),` — Provides utilities for updating `,c.jsx(t.code,{children:`package.json`}),` with new configuration data.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`As an abstract class, `,c.jsx(t.code,{children:`DesignCommand`}),` is not initialized directly but inherited by specific command implementations.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters (for inheritors):`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — The identifier for the component or action.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Record<string, string>`}),` — Additional configuration parameters.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Example of an inheritor's constructor
class MyDesignCommand extends DesignCommand {
  constructor(command: string, options: Record<string, string>) {
    super(command, options)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Triggers the command execution and main initialization logic.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-api-for-inheritors`,children:`Protected API (for inheritors)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFile(name): boolean`}),` — Checks if a file exists in the target directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(name): string`}),` — Reads the content of a file from the target directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readSample(name): string`}),` — Reads a template file from the samples directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDefinable(name, callback?): DesignReplace`}),` — Reads a file if it exists, otherwise falls back to its template.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write(name, value): void`}),` — Writes or overwrites a file with the provided content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatePackage(path, value): this`}),` — Updates a specific key in the project's `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`command-execution-workflow`,children:`Command Execution Workflow`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`make()`}),` method follows a strict execution pattern:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Validation`}),`: Verifies if a command identifier is provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Initialization`}),`: Calls the abstract `,c.jsx(t.code,{children:`initMain()`}),` method (implemented by children) to perform specific file operations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Logging`}),`: Provides console feedback on the start and end of the command.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`name-resolution`,children:`Name Resolution`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignCommand`}),` provides several helpers for consistent naming:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName()`}),`: Returns the command name in CamelCase.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode()`}),`: Returns the command name in kebab-case.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFullName()`}),`: Combines the design prefix with the command name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProjectName()`}),`: Returns the standardized project identifier.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};