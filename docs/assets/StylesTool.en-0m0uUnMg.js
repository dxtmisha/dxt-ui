import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/StylesTool - Style Processing Utilities`}),`
`,c.jsx(t.h1,{id:`stylestool-class`,children:`StylesTool Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`StylesTool`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StylesTool`}),` class is a high-level static utility container providing essential functions for the design system's style generation pipeline. It encapsulates logic for directory management, indentation control, SCSS directive construction, and Sass-compatibility transformations.`]}),`
`,c.jsxs(t.p,{children:[`By centralizing these low-level string manipulations and path lookups, it ensures consistency across all `,c.jsx(t.code,{children:`StylesTo*`}),` converters and generator classes.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Indentation Control`}),` — provides a standard 2-space indentation unit and methods to scale it based on nesting levels.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Directive Builders`}),` — standardizes the syntax for SCSS `,c.jsx(t.code,{children:`@use`}),`, `,c.jsx(t.code,{children:`@import`}),`, and `,c.jsx(t.code,{children:`@forward`}),` statements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Resolution`}),` — integrates with global configuration to determine the output destination for generated files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sass Compatibility`}),` — handles automated transformations of custom CSS function syntax into Sass-safe interpolation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vertical Formatting`}),` — manages line joining with consistent CRLF characters for Windows/UNIX compatibility.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`file-and-directory-methods`,children:`File and Directory Methods`}),`
`,c.jsx(t.h3,{id:`getdir`,children:c.jsx(t.code,{children:`getDir`})}),`
`,c.jsx(t.p,{children:`Determines the target directory structure for persisting the generated style files. It combines the core style directory with the specific project name defined in the properties configuration.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string[]`}),` — An array representing the path segments of the target directory.`]}),`
`,c.jsx(t.h2,{id:`indentation-and-spacing-methods`,children:`Indentation and Spacing Methods`}),`
`,c.jsx(t.h3,{id:`getspace`,children:c.jsx(t.code,{children:`getSpace`})}),`
`,c.jsx(t.p,{children:`Retrieves the base indentation unit used throughout the project's generated style files.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — Returns a string consisting of 2 spaces (`,c.jsx(t.code,{children:`  `}),`).`]}),`
`,c.jsx(t.h3,{id:`addspace`,children:c.jsx(t.code,{children:`addSpace`})}),`
`,c.jsx(t.p,{children:`Generates an indentation string based on a specified nesting depth level. This is used to align blocks of code within nested structures like media queries or selector blocks.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`level: number`}),` — The desired nesting level (0 for no indentation, 1 for 2 spaces, 2 for 4 spaces, etc.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The resulting indentation string.`]}),`
`,c.jsx(t.h3,{id:`increasespace`,children:c.jsx(t.code,{children:`increaseSpace`})}),`
`,c.jsx(t.p,{children:`Appends one additional level of indentation (2 spaces) to an existing space string. This is useful during recursive tree traversal where the depth increases incrementally.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — The current indentation string to be expanded.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The updated indentation string with one extra level.`]}),`
`,c.jsx(t.h2,{id:`scss-directive-methods`,children:`SCSS Directive Methods`}),`
`,c.jsx(t.h3,{id:`addimport`,children:c.jsx(t.code,{children:`addImport`})}),`
`,c.jsxs(t.p,{children:[`Constructs a standard SCSS `,c.jsx(t.code,{children:`@import`}),` directive for a given file path.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — The file path to be imported.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The formatted directive (e.g., `,c.jsx(t.code,{children:`@import "path/to/file";`}),`).`]}),`
`,c.jsx(t.h3,{id:`adduse`,children:c.jsx(t.code,{children:`addUse`})}),`
`,c.jsxs(t.p,{children:[`Constructs a modern SCSS `,c.jsx(t.code,{children:`@use`}),` directive, which is the recommended way to load member functions, mixins, and variables in modern Sass.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — The module path to be used.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The formatted directive (e.g., `,c.jsx(t.code,{children:`@use "path/to/module";`}),`).`]}),`
`,c.jsx(t.h3,{id:`addforward`,children:c.jsx(t.code,{children:`addForward`})}),`
`,c.jsxs(t.p,{children:[`Constructs an SCSS `,c.jsx(t.code,{children:`@forward`}),` directive. This is typically used in index files to expose members of a sub-module to users of the package.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — The module path to be forwarded.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The formatted directive (e.g., `,c.jsx(t.code,{children:`@forward "path/to/module";`}),`).`]}),`
`,c.jsx(t.h3,{id:`addimportproperties`,children:c.jsx(t.code,{children:`addImportProperties`})}),`
`,c.jsxs(t.p,{children:[`Generates a specialized `,c.jsx(t.code,{children:`@use`}),` directive for the core `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` library, aliasing it as `,c.jsx(t.code,{children:`ui`}),` for use in generated property blocks.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — Always returns `,c.jsx(t.code,{children:`'@use "@dxtmisha/styles" as ui;'`}),`.`]}),`
`,c.jsx(t.h2,{id:`formatting-and-utilities`,children:`Formatting and Utilities`}),`
`,c.jsx(t.h3,{id:`join`,children:c.jsx(t.code,{children:`join`})}),`
`,c.jsxs(t.p,{children:[`Combines an array of generated code lines into a single formatted string. It uses CRLF (`,c.jsx(t.code,{children:`\\r\\n`}),`) as the line separator to ensure consistent formatting across environments.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — An array of strings representing individual lines of code.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The resulting multiline string.`]}),`
`,c.jsx(t.h3,{id:`tofunctioncss`,children:c.jsx(t.code,{children:`toFunctionCss`})}),`
`,c.jsxs(t.p,{children:[`A safety utility that transforms custom `,c.jsx(t.code,{children:`@function`}),` calls within property values into Sass interpolation syntax (`,c.jsx(t.code,{children:`#{...}`}),`). This prevents Sass compilation errors when custom functions are used in contexts that require raw CSS output.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — The CSS property value string containing potential custom function calls.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The transformed string with interpolated function calls.`]}),`
`,c.jsx(t.h2,{id:`example-usage`,children:`Example Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Getting an indentation level
const indent = StylesTool.addSpace(2) // "    "

// 2. Creating an SCSS import
const importLine = StylesTool.addImport('../tokens/colors')

// 3. Transforming a custom function call
const safeValue = StylesTool.toFunctionCss('@getOpacity(0.5)') // "#{getOpacity(0.5)}"

// 4. Joining lines
const fileContent = StylesTool.join([
  StylesTool.addImportProperties(),
  importLine,
  \`.element {\`,
  \`\${indent}color: red;\`,
  \`}\`
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};