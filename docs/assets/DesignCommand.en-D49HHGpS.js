import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignCommand - Base Design Command Class`}),`
`,c.jsx(n.h1,{id:`designcommand-class`,children:`DesignCommand Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`DesignCommand`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignCommand`}),` class is a base abstract class designed to standardize the generation of files and components within the design system. It provides a common framework for reading templates, performing replacements, and writing resulting code to the project structure.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardized Execution`}),` — Provides a consistent `,c.jsx(n.code,{children:`make()`}),` entry point for all design-related generation tasks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Template Management`}),` — Includes built-in methods for reading samples and applying transformations using specialized replace objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Naming Conventions`}),` — Automatically handles various naming formats (CamelCase, kebab-case, etc.) for both components and projects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structural Integrity`}),` — Utilizes `,c.jsx(n.code,{children:`DesignStructure`}),` to ensure generated files follow the established design system hierarchy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Integration`}),` — Provides utilities for updating `,c.jsx(n.code,{children:`package.json`}),` with new configuration data.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As an abstract class, `,c.jsx(n.code,{children:`DesignCommand`}),` is not initialized directly but inherited by specific command implementations.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters (for inheritors):`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — The identifier for the component or action.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Record<string, string>`}),` — Additional configuration parameters.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Example of an inheritor's constructor
class MyDesignCommand extends DesignCommand {
  constructor(command: string, options: Record<string, string>) {
    super(command, options)
  }
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Triggers the command execution and main initialization logic.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-api-for-inheritors`,children:`Protected API (for inheritors)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFile(name): boolean`}),` — Checks if a file exists in the target directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(name): string`}),` — Reads the content of a file from the target directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readSample(name): string`}),` — Reads a template file from the samples directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDefinable(name, callback?): DesignReplace`}),` — Reads a file if it exists, otherwise falls back to its template.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write(name, value): void`}),` — Writes or overwrites a file with the provided content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatePackage(path, value): this`}),` — Updates a specific key in the project's `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`command-execution-workflow`,children:`Command Execution Workflow`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`make()`}),` method follows a strict execution pattern:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Validation`}),`: Verifies if a command identifier is provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Initialization`}),`: Calls the abstract `,c.jsx(n.code,{children:`initMain()`}),` method (implemented by children) to perform specific file operations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Logging`}),`: Provides console feedback on the start and end of the command.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`name-resolution`,children:`Name Resolution`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignCommand`}),` provides several helpers for consistent naming:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName()`}),`: Returns the command name in CamelCase.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode()`}),`: Returns the command name in kebab-case.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFullName()`}),`: Combines the design prefix with the command name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProjectName()`}),`: Returns the standardized project identifier.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};