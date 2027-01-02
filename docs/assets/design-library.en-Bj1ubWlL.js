import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-library - Library Entry Point Generator`}),`
`,c.jsx(t.h1,{id:`dxt-library`,children:`dxt-library`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-library`}),` command is a CLI utility that generates a consolidated entry point (`,c.jsx(t.code,{children:`src/library.ts`}),`) for the entire UI library. It uses the `,c.jsx(t.code,{children:`LibraryExport`}),` class to scan primary subfolders and dynamically compile all exports into a single public interface.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Entry Point`}),`: Compiles multiple directories into a single optimized export interface.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Module Handling`}),`: Automatically handles wildcard exports for TypeScript utilities and creates named exports for Vue components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Filtering`}),`: Excludes unit test files and files marked with a non-export directive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Style Bundling`}),`: Automatically incorporates global styles into the generated entry file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sub-Library Generation`}),`: Optionally creates an additional export file (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`) containing utilities, composables, classes, and types without Vue components or styles.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(t.p,{children:`The entry point compilation workflow automates the assembly of all module exports:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`The script scans the designated source subdirectories (`,c.jsx(t.code,{children:`classes`}),`, `,c.jsx(t.code,{children:`components`}),`, `,c.jsx(t.code,{children:`composables`}),`, `,c.jsx(t.code,{children:`functions`}),`, `,c.jsx(t.code,{children:`global`}),`, `,c.jsx(t.code,{children:`types`}),`) using recursive directory reading tools.`]}),`
`,c.jsxs(t.li,{children:[`It filters out unit test files (containing `,c.jsx(t.code,{children:`.test.`}),`) and files containing the `,c.jsx(t.code,{children:`// export:none`}),` directive.`]}),`
`,c.jsxs(t.li,{children:[`For each valid TypeScript file (`,c.jsx(t.code,{children:`.ts`}),`), it appends a standard wildcard export.`]}),`
`,c.jsxs(t.li,{children:[`For each Vue SFC file (`,c.jsx(t.code,{children:`.vue`}),`), it generates an import and maps it to a named constant export for clean consumption.`]}),`
`,c.jsxs(t.li,{children:[`It checks for the existence of `,c.jsx(t.code,{children:`style.scss`}),` or `,c.jsx(t.code,{children:`style.css`}),` in the base input directory and prepends their import statements if found (unless `,c.jsx(t.code,{children:`--no-style`}),` is specified).`]}),`
`,c.jsxs(t.li,{children:[`It writes the compiled code directly to `,c.jsx(t.code,{children:`src/library.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[`If the `,c.jsx(t.code,{children:`--sub`}),` option is specified, it additionally generates `,c.jsx(t.code,{children:`src/library/_library.ts`}),` omitting the `,c.jsx(t.code,{children:`components`}),` folder and styles, with adjusted relative export paths.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsx(t.p,{children:`No complex setup is required to run the library entry point generator. The script automatically reads configurations and processes the preset export directories.`}),`
`,c.jsx(t.h3,{id:`cli-options`,children:`CLI Options`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--no-style`}),`: Excludes global style imports from the generated library.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--sub`}),`: Generates an additional `,c.jsx(t.code,{children:`src/library/_library.ts`}),` sub-library entry point without components or styles.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.p,{children:`Standard generation:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library
`})}),`
`,c.jsx(t.p,{children:`Generate without styles:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library --no-style
`})}),`
`,c.jsx(t.p,{children:`Generate with an additional sub-library file:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library --sub
`})}),`
`,c.jsx(t.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsx(t.p,{children:`Upon successful execution, the tool creates or updates the following files in the package:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`src/library.ts`}),`: The unified entry point containing all imports, named component exports, and wildcards.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`src/library/_library.ts`}),` `,c.jsxs(t.em,{children:[`(optional, when `,c.jsx(t.code,{children:`--sub`}),` is enabled)`]}),`: The sub-library entry point without components and styles, intended for non-UI or headless usage.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};